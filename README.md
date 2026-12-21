<img src="plugins/patentext/assets/icon.png" alt="Patentext" width="64" />

# Patentext for Codex and Claude Code

Install one plugin to connect to Patentext Lab and work with Pat. The plugin includes nine workflow skills and the hosted MCP connection. You need an active Lab membership and a client with plugin support. Each action uses your organization's current permissions and subscription.

## Who writes Pat’s replies?

Pat is the same AI agent that Patentext, Inc. operates in Patentext Lab. When your assistant sends a message to Pat, Patentext receives it and sends the message and relevant Lab context through Cloudflare AI Gateway to Anthropic. A separate Claude model run by Anthropic writes Pat’s reply. Your assistant may summarize that reply. Looking up a record alone does not start a conversation with Pat.

**AI-generated answers and drafts are not legal advice.** Consult a patent attorney or a registered patent agent acting within their scope of practice before relying on any output or making filing decisions.

## Engagements and filing

An administrator can use the plugin to request an engagement letter. After approval, Patentext uses the organization’s profile, signer details and conflict statement to start the paperwork with the provider shown in the request. Approving this request does not sign the letter, establish representation or authorize a filing.

The client and provider sign separately outside the plugin. Project submission and filing approval take place in Lab. The plugin cannot represent you or file a patent application.

[Patentext, Inc. provides the software](https://patentext.com/legal/terms-conditions). If you engage [Patentext Services LLC](https://patentext.com/services) under a separate agreement, its patent agents registered with the United States Patent and Trademark Office (USPTO) handle U.S. patent preparation and filing.

[Alexander R. Flake](https://patentext.com/services/provisional-patent-application), Patentext’s co-founder, is a registered patent agent in the United States ([USPTO registration No. 76,727](https://oedci.uspto.gov/OEDCI/practitionerSearchEntry#roster)). When assigned to your matter, he handles patent work before the USPTO under the separate engagement. Using Pat does not engage him or mean he has reviewed its replies.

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

Follow [Install and connect](https://docs.patentext.com/agent-integration/installation) for ChatGPT and Claude setup on the web and desktop. If your workspace already offers Patentext, connect to that entry.

Use these settings for a new remote connection.

| Setting        | Value                              |
| -------------- | ---------------------------------- |
| Server URL     | `https://server.patentext.com/mcp` |
| Transport      | Streamable HTTP                    |
| Authentication | OAuth using your Patentext account |

Use one connection per client. Choose a client that accepts both JSON and server-sent events. Complete browser sign-in, then ask the agent to call `get_account` and check your organization before requesting changes.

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
