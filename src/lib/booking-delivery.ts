import { ImapFlow } from "imapflow";
import nodemailer, { type SendMailOptions } from "nodemailer";
import { setTimeout as wait } from "node:timers/promises";

type DeliverySettings = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  to: string;
};

const sending = new Set<string>();
const accepted = new Set<string>();

export const receiptLifetime = 24 * 60 * 60;
export const validRequestId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function bookingMessageId(id: string) {
  return `<booking-${id}@amaxtattoo.com>`;
}

export async function inInbox(client: ImapFlow, messageId: string) {
  // Synchronize a mailbox opened before SMTP submitted the message.
  await client.noop();
  const ids = await client.search({ header: { "message-id": messageId } }, { uid: true });
  if (!Array.isArray(ids)) throw new Error("Inbox search failed");
  return ids.length > 0;
}

async function openInbox({ host, user, pass, to }: Pick<DeliverySettings, "host" | "user" | "pass" | "to">) {
  if (host !== "smtp.gmail.com" || user.toLowerCase() !== to.toLowerCase()) return null;
  const client = new ImapFlow({
    host: "imap.gmail.com",
    port: 993,
    secure: true,
    auth: { user, pass },
    logger: false,
    disableAutoIdle: true,
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 5000,
  });
  client.on("error", () => console.warn("Consultation receipt connection unavailable."));
  try {
    await client.connect();
    const mailbox = await client.mailboxOpen("INBOX", { readOnly: true });
    if (!mailbox.readOnly) throw new Error("Read-only access required");
    return client;
  } catch (error) {
    client.close();
    throw error;
  }
}

// A late check is deliberately independent of the SMTP submission path.
export async function checkBookingReceipt(id: string) {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const to = process.env.BOOKING_TO_EMAIL?.trim();
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  if (!validRequestId.test(id) || !user || !pass || !to) return null;
  const client = await openInbox({ host, user, pass, to });
  if (!client) return null;
  try {
    return await inInbox(client, bookingMessageId(id));
  } finally {
    client.close();
  }
}

export async function deliverBooking(id: string, settings: DeliverySettings, message: SendMailOptions) {
  if (sending.has(id)) return { status: "pending" } as const;
  if (accepted.has(id)) return { status: "duplicate" } as const;
  sending.add(id);
  const messageId = bookingMessageId(id);
  const { host, port, secure, user, pass, to } = settings;
  let inbox: ImapFlow | null = null;
  try {
    try {
      inbox = await openInbox(settings);
      if (inbox && await inInbox(inbox, messageId)) return { status: "duplicate" } as const;
    } catch (error) {
      if (!(error instanceof Error)) throw error;
      console.warn("Earlier consultation receipt could not be checked.");
      inbox?.close();
      inbox = null;
    }

    const transport = nodemailer.createTransport({
      host, port, secure, requireTLS: !secure, auth: { user, pass },
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    });
    const receipt = await transport.sendMail({
      ...message, messageId, from: { name: "AMAX Tattoo", address: user }, to,
    });
    if (receipt.accepted.length !== 1 || receipt.accepted[0] !== to || receipt.rejected.length) {
      return { status: "rejected" } as const;
    }
    accepted.add(id);
    setTimeout(() => accepted.delete(id), receiptLifetime * 1000).unref();

    // After SMTP acceptance a failed receipt check must never prompt a second send.
    if (inbox) {
      try {
        for (const delay of [0, 500]) {
          if (delay) await wait(delay);
          if (await inInbox(inbox, messageId)) return { status: "received" } as const;
        }
      } catch (error) {
        if (!(error instanceof Error)) throw error;
        console.warn("Consultation accepted by SMTP; Inbox verification unavailable.");
      }
    }
    return { status: "accepted" } as const;
  } finally {
    sending.delete(id);
    inbox?.close();
  }
}
