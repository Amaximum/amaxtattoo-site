# Two-device workflow

Both computers use the same GitHub repository and the `main` branch.

## Start work

Run this before editing on either computer:

```powershell
git pull --rebase
npm install
```

`git pull --rebase` first downloads the other computer's commits and then reapplies any local commits on top. If there are uncommitted local changes, Git automatically stashes and restores them in this clone.

## Finish work

When a change is ready to share:

```powershell
git status
git add <changed-files>
git commit -m "Describe the change"
git push origin main
```

Do not work on the same file on both computers before pushing. Push completed work from the first computer, then run `git pull --rebase` on the second before editing that file.

## If Git reports a conflict

Resolve the marked sections in the reported file, then run:

```powershell
git add <resolved-file>
git rebase --continue
git push origin main
```

## Local-only files

Keep `.env.local`, Google service-account JSON files, and `.claude/settings.local.json` only on the computer where they are needed. These files are ignored by Git and are never shared through the repository. Copy only the required secret configuration manually through a secure channel.

For the deployed site, store the Base64-encoded service-account JSON in the hosting provider's `GOOGLE_SERVICE_ACCOUNT_KEY_BASE64` environment variable. Use the same `GOOGLE_SEARCH_CONSOLE_SITE_URL` and `SEARCH_CONSOLE_API_TOKEN` there. Environment variables are shared through the deployment provider, not Git.