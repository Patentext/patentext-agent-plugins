# Patentext

This package connects Codex and Claude Code to the hosted Patentext server and supplies nine workflow skills. See the [installation guide](../../README.md).

In Claude Code 2.1.275 or later, install from the Patentext marketplace with this command.

```text
/plugin install patentext --marketplace Patentext/patentext-agent-plugins
```

## Who writes Pat’s replies?

Pat is the same AI agent that Patentext, Inc. operates in Patentext Lab. When your assistant sends a message to Pat, Patentext receives it and sends the message and relevant Lab context through Cloudflare AI Gateway to Anthropic. A separate Claude model run by Anthropic writes Pat’s reply. Your assistant may summarize that reply. Looking up a record alone does not start a conversation with Pat.

**AI-generated answers and drafts are not legal advice.** Consult a patent attorney or a registered patent agent acting within their scope of practice before relying on any output or making filing decisions.

## Engagements and filing

An administrator can use the plugin to request an engagement letter. After approval, Patentext uses the organization’s profile, signer details and conflict statement to start the paperwork with the provider shown in the request. Approving this request does not sign the letter, establish representation or authorize a filing.

The client and provider sign separately outside the plugin. Project submission and filing approval take place in Lab. The plugin cannot represent you or file a patent application.

[Patentext, Inc. provides the software](https://patentext.com/legal/terms-conditions). If you engage [Patentext Services LLC](https://patentext.com/services) under a separate agreement, its patent agents registered with the United States Patent and Trademark Office (USPTO) handle U.S. patent preparation and filing.

[Alexander R. Flake](https://patentext.com/services/provisional-patent-application), Patentext’s co-founder, is a registered patent agent in the United States ([USPTO registration No. 76,727](https://oedci.uspto.gov/OEDCI/practitionerSearchEntry#roster)). When assigned to your matter, he handles patent work before the USPTO under the separate engagement. Using Pat does not engage him or mean he has reviewed its replies.

## Package contents

- `.codex-plugin/plugin.json`: OpenAI compatibility manifest, explicitly referencing the shared skills and MCP configuration.
- `.claude-plugin/plugin.json`: Claude Code plugin metadata.
- `.mcp.json`: shared remote MCP connection configuration for OpenAI clients and Claude Code.
- `skills/<name>/SKILL.md` contains a short workflow, relevant tools and a guide to read on demand.

The package uses the supported OpenAI compatibility layout because the local Codex 0.162.0 loader discovered the strategy skill but reported no MCP servers with a root portable `plugin.json`. Using `.codex-plugin/plugin.json` with `mcpServers: "./.mcp.json"` restored server discovery. Keep the root portable manifest absent while this workaround is needed.

## Connection setup

The production endpoint is `https://server.patentext.com/mcp`, using Streamable HTTP and OAuth. Users authenticate with their own Patentext accounts; do not include access tokens or client secrets in the package.

Keep the [portable Agent Plugins example](../../examples/mcp.json) synchronized with the endpoint in `.mcp.json`. The example uses `type: "streamable-http"` and the packaged configuration uses `type: "http"`. The server publishes OAuth discovery metadata for clients to initiate sign-in.

## Maintain the skills

Write a short task-oriented description and keep the body under 400 words. Use the tool names from the server contract in backticks. Include the relevant public workflow guide slug so agents can find it through `read_product_docs`. Keep detailed product explanations in the guides. The pat skill covers active turns, queued message recovery, questionnaires and both approval paths. Check parameter names against the matching server implementation. The tool snapshot only checks names and access levels.

Keep both plugin versions and descriptions synchronized. The shared MCP config belongs at the package root. Never bundle a user session, access token or approval ID.

## License

The [MIT License](LICENSE) covers the plugin source, configuration, skills, documentation and validation scripts. Keep the copyright and permission notice with copies or substantial portions of this work.

Patentext, Inc. reserves all rights in the Patentext name, logos, icons and other branding assets. These assets are excluded from the MIT license. No trademark rights are granted.

Use your own branding for a fork unless you have permission to use Patentext branding. Use identical artwork for the Codex and Claude icons and update both manifests if the paths change.

The hosted MCP server, Pat and Patentext platform remain proprietary. Use of the hosted service is subject to the [Patentext Terms of Service](https://patentext.com/legal/terms-conditions).
