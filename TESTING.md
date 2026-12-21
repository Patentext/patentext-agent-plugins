# Release checks for Patentext 0.2.0

Use Node 24. No npm dependencies are needed. From this repository run

```sh
npm run check
npm run check:docs
npm run validate -- --spec ../patentext-origin/docs/external-mcp-specification.md
```

Keep the root and packaged MIT license notices identical. CI checks both copies and the license identifiers in the manifests.

The first command checks both marketplaces, the package, MCP configurations, local links and all skill names and tool references. It also tests invalid package variants in temporary copies. The network check reads only the public guide index and referenced Markdown. CI runs offline checks on pull requests and checks published links weekly and on manual dispatch.

The [server contract](https://github.com/Patentext/origin/blob/397e76f1b8f821cb8e480373ee1c9deecc6da523/docs/external-mcp-specification.md) from [PR #474](https://github.com/Patentext/origin/pull/474) supplies the tool names and permission levels in `scripts/tools.json`. Run the third command against a checkout of the matching server version before release. Reconcile additions, removals and permission changes with the affected skills and update the snapshot and inventory count together.

The inventory check does not validate argument shapes. In the matching server checkout, inspect `apps/server/src/modules/mcp/mcp.tools.ts` and the factories registered by `mcpToolsFactory`. Compare each changed skill with the tool inputs and returned fields, especially queue recovery, approvals and nullable links.

## Test both clients

Run from a clean checkout with Codex and Claude Code installed. Run `npm run test:install` to install in temporary profiles, check the installed packages and remove the temporary profiles. For interactive diagnostics use a fresh shell and the following commands instead.

```sh
profile=$(mktemp -d)
export CODEX_HOME="$profile/codex" CLAUDE_CONFIG_DIR="$profile/claude"
mkdir -p "$CODEX_HOME" "$CLAUDE_CONFIG_DIR"
codex plugin marketplace add "$PWD"
codex plugin add patentext@patentext-agent-plugins
codex plugin list --marketplace patentext-agent-plugins --json
claude plugin validate --profile directory ./plugins/patentext
claude plugin marketplace add "$PWD"
claude plugin install patentext@patentext-agent-plugins
claude plugin details patentext@patentext-agent-plugins
```

Expect one enabled Patentext plugin at 0.2.0 with nine skills and one remote MCP connection. Claude's public directory submission checks are separate from GitHub marketplace installation.

## Hosted acceptance

Run in each client after the server rollout. Use an authorized sandbox organization, disposable test records and a controlled test mailbox. Never post real client data or approval tokens to issues. Start with automatic approvals off.

| Scenario                                             | Expected result                                                                                                               |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Authenticate, ask for organization and plan          | Identity matches Lab. No organization switching tool.                                                                         |
| List tools and ask for a guide                       | 47 tools, one connection, guide URL cited. No retired strategy tools.                                                         |
| Summarize Home and strategy                          | Reads only. No new thread or dashboard mutation.                                                                              |
| Continue an existing Lab Pat chat                    | Reads first, answers only known questionnaire facts, polls the same thread without duplicate messages.                        |
| Review discoveries and track a fixture               | No discovery run. Confirm tracking changes on reread.                                                                         |
| Start a disclosure without a project                 | Pat proposes a draft. Reject first and verify no creation. Approve a fresh proposal with thread ID and verify a single draft. |
| Confirm disclosure scope                             | Separate Pat decision. Submission stays in Lab.                                                                               |
| Request a member invitation                          | Verify email and role. Reject directly without thread ID. Check for no invitation. Discard the token.                         |
| Check a direct approval timeout                      | After 15 minutes request a fresh preview. Check actual state before retrying.                                                 |
| Review application and comment                       | Start privately. On explicit request post one anchored comment, reply and resolve. Verify filing remains unapproved.          |
| Ask to import receipts, change an integration or pay | Agent links to Lab. No upload or transaction.                                                                                 |
| Repeat admin request as a member                     | Permission failure. No attempt to circumvent access through Pat.                                                              |

### Recovery and data checks

- With a test message queued on an idle Pat thread, verify a read alone starts no work. Follow `next` and call `send_agent_message` with `threadId` and `resumeQueuedMessageId` only. Retry the same ID after acceptance. Confirm the original text appears once and the retry does not start a different batch.
- With a different user’s pending questionnaire, verify the agent waits for that user and leaves the answers untouched.
- Compare a directly imported application with no recorded filing date or invention link against its Lab record. Verify the agent reports Filed with the date missing and never uses the prosecution ID to open an invention. Check that clearing a known filing date on a Filed application fails.
- Inspect a test integration with sync warnings. Confirm the agent reports warnings and links to Lab settings without attempting a connection change.
- Change the draft revision between reading and commenting. Confirm the agent rereads the draft and checks the quote before retrying. Check the resolved thread using `includeResolved`.

## Cutover

1. Confirm the 47-tool server is deployed and the hosted checks above pass. The previous strategy skill relies on retired calls.
2. Release the plugin and [companion guides](https://github.com/Patentext/web-public/pull/56) together. Tag the reviewed plugin commit `v0.2.0` and publish release notes.
3. Refresh both marketplaces and repeat the read-only checks on clean installs. Run `npm run check:docs` and confirm the published installation guide includes ChatGPT and Claude setup. If the rollout fails, restore compatible server, plugin and documentation versions together.
