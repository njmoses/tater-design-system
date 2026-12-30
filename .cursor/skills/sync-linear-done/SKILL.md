---
name: sync-linear-done
description: Moves "In Progress" Linear tickets to "Done" once their pull request is merged and the production deploy has succeeded.
disable-model-invocation: true
---

# Sync Linear tickets to Done

Mark Linear tickets as "Done" only when their PR is merged AND the production deploy succeeded.

## Configuration

Work out which Linear project to use, in this order:

1. If I typed a project name after the command (for example `/complete-linear-tickets Portfolio`), use that.
2. Otherwise read `.cursor/linear-project.md` in this repo and use the project named there.
3. If neither exists, stop and ask me which Linear project to use. Never guess, and never search the whole workspace.

Look the project up with the Linear MCP using the exact name. If it can't be found, or the name matches more than one project, stop and tell me.

Other settings:
- Status names: "In Progress" -> "Done"

## Prerequisites

- The Linear MCP server is connected in Cursor and can update issues.
- `gh auth status` succeeds.

## Steps

1. Use the Linear MCP tools to list issues with status exactly "In Progress".
2. If there are none, reply exactly: `No tickets are in progress`
3. For each ticket, find its pull request with `gh pr list --state all --search "<IDENTIFIER>" --json number,url,state,mergedAt,mergeCommit`.
   - No PR found: leave it alone and note it.
   - PR still open or closed without merging: leave it alone. Do not change the status.
   - PR merged: check the production deploy for the merge commit. Use `gh api repos/{owner}/{repo}/commits/<mergeCommitSha>/status` and `gh api repos/{owner}/{repo}/deployments?sha=<mergeCommitSha>` with its latest status.
     - Deploy succeeded: move the ticket to "Done" in Linear (using that ticket's own team workflow).
     - Deploy pending: leave it "In Progress" and say it is still deploying.
     - Deploy failed or no deploy found: leave it "In Progress" and report it.
4. Never change any status other than "In Progress" -> "Done". Never touch branches or code.

## Final response

A table: Ticket | PR | Result (Done / waiting on deploy / PR not merged / needs attention).