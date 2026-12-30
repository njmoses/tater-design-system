---
name: complete-linear-tickets
description: Finds Linear tickets with status "Todo", implements each one on its own branch, opens one pull request per ticket, and moves each ticket to "In Progress".
disable-model-invocation: true
---

# Complete Linear tickets

Implement every Linear ticket in the "Todo" status, one at a time, with one branch and one pull request per ticket.

## Configuration

Work out which Linear project to use, in this order:

1. If I typed a project name after the command (for example `/complete-linear-tickets Portfolio`), use that.
2. Otherwise read `.cursor/linear-project.md` in this repo and use the project named there.
3. If neither exists, stop and ask me which Linear project to use. Never guess, and never search the whole workspace.

Look the project up with the Linear MCP using the exact name. If it can't be found, or the name matches more than one project, stop and tell me.

Other settings:
- Team filter: (optional, leave blank to include all teams that have this project)
- Default branch: main
- Status names: "Todo" -> "In Progress" (set when the PR is created)

## Prerequisites

Check these first. If any fail, stop and tell me what is missing. Do not continue.

- The Linear MCP server is connected in Cursor and can update issues.
- `gh auth status` succeeds.
- `git status` shows a clean working tree. If there are uncommitted changes, stop and tell me. Never stash or discard them.

## Step 1: Find the tickets

1. Use the Linear MCP tools to list issues whose status name is exactly "Todo" (apply the team filter if set). Do not include Backlog, In Progress, or any other status.
2. If there are none, reply with exactly: `No tickets are ready for build`
   Add nothing else, create nothing, and stop.
3. Otherwise, list the tickets (identifier and title) and process them sequentially.

## Step 2: For each ticket, in order

### 2a. Skip if already started
Skip the ticket if a branch or open PR for it already exists (search by identifier with `git branch -a` and `gh pr list --search "<IDENTIFIER>"`). Record it under "Skipped" in the final summary.

### 2b. Review the ticket
Read the full ticket through Linear: description, acceptance criteria, comments, sub-issues, attachments, and images. If it links a Figma frame, read it with the Figma MCP.

If the acceptance criteria are missing, contradictory, or too ambiguous to implement without guessing, skip the ticket. Do not create a branch and do not change its status. Record the reason under "Skipped".

Read this project's Cursor rules (`.cursor/rules/`) before writing code and follow them, especially the token rules: never hardcode color, spacing, or typography values.

### 2c. Create the branch
1. `git fetch origin`, check out the default branch, and `git pull --ff-only`.
2. Create the branch from the default branch, never from a previous ticket's branch. Use the ticket's Linear branch name (`gitBranchName`) if available. Otherwise use `<identifier>-<kebab-case-title>`, lowercase, for example `eng-123-add-resume-download`.

### 2d. Implement
- Implement exactly what the acceptance criteria describe. No extra features or unrelated refactors.
- Run `npm run build` and fix any TypeScript or build errors. Unused imports and type errors fail the Vercel deploy.
- Run the linter and tests if the project has them.

### 2e. Commit and push
1. Stage only the files related to this ticket. Never commit `.env*` files or secrets.
2. Commit with the message `<IDENTIFIER>: <ticket title>`.
3. `git push -u origin <branch>`. Never force push.

### 2f. Open the pull request
Use `gh pr create` against the default branch:
- Title: `<IDENTIFIER>: <ticket title>`
- Body: a short summary of what changed, a checklist of the acceptance criteria (checked off), the ticket URL, and anything I should look at closely.
- If the build or checks still fail after reasonable attempts to fix them, open the PR as a draft and say what is failing.

### 2g. Update the Linear status
Once the PR exists, move the ticket from "Todo" to "In Progress" using the Linear MCP. Look up the status in that ticket's own team workflow, because status IDs differ between teams. Do this only after the PR is successfully created. If the PR step failed, leave the ticket as "Todo" and report it. If the status update fails, do not retry in a loop. Report it in the summary.

### 2h. Reset
Check out the default branch again before starting the next ticket.

## Rules

- One ticket means one branch and one PR. Never combine tickets.
- Never merge a PR, never push to the default branch.
- Only ever change ticket status from "Todo" to "In Progress", and only in step 2g. Never mark a ticket "Done" here. That is handled by `/sync-linear-done`.
- Never delete branches or files outside the scope of a ticket.
- If a ticket is blocked or depends on another ticket, skip it and say why.

## Final response

Reply with a summary table: Ticket | Branch | PR link | Linear status. Then list any skipped tickets with the reason for each.