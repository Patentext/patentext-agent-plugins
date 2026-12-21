<img src="plugins/patentext/assets/icon.png" alt="Patentext" width="64" />

# Patentext for Codex and Claude Code

Install one plugin to connect to Patentext Lab and work with Pat. The plugin includes nine workflow skills and the hosted MCP connection. You need an active Lab membership and a client with plugin support. Each action uses your organization's current permissions and subscription.

## Install

Choose your agent below. The plugin connects to Patentext's hosted service. You do not need a local server.

### Codex

Add the Patentext marketplace from your terminal:

```sh
codex plugin marketplace add Patentext/patentext-agent-plugins
```

Then install the plugin:

1. Open the plugin browser: enter `/plugins` in Codex CLI, or open **Plugins** in the desktop app.
2. Choose the **Patentext** marketplace and install **patentext**.
3. Start a new chat and follow the sign-in steps below.

See [OpenAI's plugin guide](https://learn.chatgpt.com/docs/plugins) for more about installing and managing plugins.

### Claude Code

Run these commands in your terminal:

```sh
claude plugin marketplace add Patentext/patentext-agent-plugins
claude plugin install patentext@patentext-agent-plugins
```

Start a new Claude Code session, then follow the sign-in steps below.

See [Claude Code's marketplace guide](https://code.claude.com/docs/en/plugin-marketplaces) for more about plugin installation.

## Connect your Patentext account

The plugin uses your Patentext sign-in. You do not need to create or paste an API key.

- **Codex:** follow the connection prompt when installing or first using Patentext.
- **Claude Code:** enter `/mcp`, select the Patentext server, and follow the authentication flow.

Complete the browser sign-in with the account you use for Patentext. If asked to choose an organization, select the one whose records you want to use, then return to your agent.

Ask “Use Patentext to show my organization, role and plan without changing anything.” Check the organization before continuing. If it is wrong, reconnect under the correct organization.

## Try a workflow

| Skill                | Example                                                                             |
| -------------------- | ----------------------------------------------------------------------------------- |
| `patentext`          | What needs my attention on the Lab dashboard?                                       |
| `pat`                | Find my last conversation with Pat and summarize open questions.                    |
| `strategy`           | Which revenue sources have gaps in invention coverage?                              |
| `inventions`         | Show untracked discoveries and their originality status.                            |
| `disclosures`        | Help Pat complete the disclosure using the facts in these design notes.             |
| `projects`           | Check what I still need before submitting this project.                             |
| `portfolio`          | Group these applications by family and jurisdiction.                                |
| `application-review` | Compare the shared draft to the disclosure and show me proposed comments privately. |
| `administration`     | Check pending invitations before inviting our new engineer.                         |

## Control what changes

Messages and questionnaire answers can change records. For a private review, ask your agent to read only. Posting a draft comment or changing tracking can take effect immediately. Pat handles substantive edits. Your agent can approve supported proposals automatically if you instruct it to. Check the target, role and scope before delegating decisions.

Upload receipts, submit projects, approve filing, sign agreements and manage payments in Lab. Keep confidential material out of public prompts and issue reports. Read the [agent integration guide](https://docs.patentext.com/agent-integration/overview) for more examples.

## If Pat stops responding

Ask your agent to read the latest conversation before repeating a request. If Pat is idle with a message still queued, ask it to resume that message by ID without adding new text. If another user’s questionnaire blocks the queue, wait for them to answer or dismiss it in Lab.

## ChatGPT, Claude and other MCP clients

A remote connection gives your client Patentext tools. The nine workflow skills come with the Codex and Claude Code plugin.

- **ChatGPT** — Open [Plugins](https://chatgpt.com/plugins) on the web and choose **+ → Add custom MCP server**. Use the settings below, review the tools and install Patentext. In the same workspace, select it with `@` in a new chat. If it’s unavailable on desktop, use the web app.
- **Claude** — On the web or desktop, open [Connectors](https://claude.ai/customize/connectors) and choose **+ Add → Add custom connector**. Use the settings below, connect your account and enable Patentext in the chat.

If your workspace already offers Patentext, connect to that entry. If you cannot add a server, ask your workspace administrator. See [Install and connect](https://docs.patentext.com/agent-integration/installation) for more help.

Use these settings for a new remote connection.

| Setting        | Value                              |
| -------------- | ---------------------------------- |
| Server URL     | `https://server.patentext.com/mcp` |
| Transport      | Streamable HTTP                    |
| Authentication | OAuth using your Patentext account |

Use one connection per client. Choose a client that accepts both JSON and server-sent events. Complete browser sign-in, then ask the agent to call `get_account` and check your organization before requesting changes.

## Maintainers

See the [validation and release checklist](TESTING.md) for local tests, hosted acceptance and rollout order.

## Help

- **The plugin is missing:** check that you added the Patentext marketplace, then reopen your agent's plugin browser.
- **Patentext tools are unavailable:** check that the plugin is installed and enabled, complete sign-in, and start a new chat.
- **You cannot access your organization:** confirm that you signed in with the same account you use in Patentext Lab and have access to the intended organization.
- **Sign-in has expired:** reconnect Patentext through your agent's connection settings. In Claude Code, use `/mcp` to re-authenticate.

For installation problems, [open an issue](https://github.com/Patentext/patentext-agent-plugins/issues) with your agent's name, version, and the error message. Keep credentials and confidential invention details out of public issues.

## License

The [MIT License](LICENSE) covers the plugin source, configuration, skills, documentation and validation scripts. Keep the copyright and permission notice with copies or substantial portions of this work.

Patentext, Inc. reserves all rights in the Patentext name, logos, icons and other branding assets. These assets are excluded from the MIT license. No trademark rights are granted.

The hosted MCP server, Pat and Patentext platform remain proprietary. Use of the hosted service is subject to the [Patentext Terms of Service](https://patentext.com/legal/terms-conditions).
