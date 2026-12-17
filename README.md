# Invoice Converter MCP & Agent Kit

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-felixgraeber-invoice-converter-mcp-1b0df9ac/badge.svg)](https://www.tensorblock.co/mcp/servers/github-felixgraeber-invoice-converter-mcp-1b0df9ac)

Authoritative **KoSIT XRechnung 3.0.2**, **ZUGFeRD / Factur-X**, **Peppol BIS Billing 3.0**, **UBL 2.1**, and **CII (EN 16931)** e-invoice validation and conversion for AI assistants and coding agents.

- **Free out of the box (no login or API key required):** `validate_einvoice`, `explain_validation_error`, and `check_leitweg_id` on `/api/v1/mcp` (rate-limited per IP/day).
- **1-Click OAuth 2.1 in Cursor, Claude Code, VS Code, Windsurf & Codex:** connect `https://mcp.invoice-converter.com/mcp` directly via Loopback Dynamic Client Registration (RFC 7591 + RFC 8252 + PKCE) — includes 1 free connected-assistant conversion per account.
- **1-Click in Claude (Web, Desktop, Mobile):** [Claude Connectors Directory — Invoice Converter](https://claude.ai/directory/connectors/invoice-converter).
- **Listed on Glama:** [Invoice Converter on Glama MCP Registry](https://glama.ai/mcp/servers/FelixGraeber/invoice-converter-mcp) — browse tools, inspect the quality score, or test online with [Glama MCP Inspector](https://glama.ai/mcp/inspector).
- **Metered PDF & Canonical JSON Conversion (API Key):** Pass your External API Bearer key from [invoice-converter.com/en/developer-api](https://www.invoice-converter.com/en/developer-api).

---

## Quickstart: Connect in 10 Seconds

### Interactive OAuth 2.1 (PDF → E-Invoice Conversion in Claude Code, Cursor, VS Code, Windsurf, Codex)

**Claude Code:**

```bash
claude mcp add --transport http invoice-converter https://mcp.invoice-converter.com/mcp
```

**Cursor / VS Code / Windsurf (`mcp.json`):**

```json
{
  "mcpServers": {
    "invoice-converter": {
      "url": "https://mcp.invoice-converter.com/mcp"
    }
  }
}
```

On first use, your browser opens the Invoice Converter OAuth consent screen where you sign in, pick the company for this connection, and approve access. You can review or revoke connected AI clients anytime in **Profile → Connected AI clients**.

### Free Validation Without Login (`/api/v1/mcp`)

Add to `.mcp.json` / MCP client config (zero auth required for KoSIT validation, error explanation, and Leitweg-ID checks):

```json
{
  "mcpServers": {
    "invoice-converter": {
      "type": "http",
      "url": "https://mcp.invoice-converter.com/api/v1/mcp"
    }
  }
}
```

With an External API key (for automated PDF/JSON conversion and higher limits):

```json
{
  "mcpServers": {
    "invoice-converter": {
      "type": "http",
      "url": "https://mcp.invoice-converter.com/api/v1/mcp",
      "headers": {
        "Authorization": "Bearer ${INVOICE_CONVERTER_API_KEY}"
      }
    }
  }
}
```

### Stdio Bridge (`npx`) for Clients Without Remote HTTP Support

```json
{
  "mcpServers": {
    "invoice-converter": {
      "command": "npx",
      "args": ["-y", "invoice-converter-mcp"],
      "env": {
        "INVOICE_CONVERTER_API_KEY": ""
      }
    }
  }
}
```

### Claude (Web, Desktop, Mobile)

Connect with one click from the official Claude Directory:
**[https://claude.ai/directory/connectors/invoice-converter](https://claude.ai/directory/connectors/invoice-converter)**

---

## Available MCP Tools (`/api/v1/mcp`)

| Tool | Auth | Description |
|---|---|---|
| `validate_einvoice` | **Free** (20/day/IP) | Validate XRechnung XML or hybrid ZUGFeRD/Factur-X PDF against official KoSIT & EN 16931 rules. Returns structured rule IDs, XPaths, expected/actual values, and fix hints. |
| `explain_validation_error` | **Free** (60/day/IP) | Deterministic repair guidance for KoSIT and Schematron rule IDs (e.g., `BR-DE-15`, `BR-CO-10`). |
| `check_leitweg_id` | **Free** (60/day/IP) | Validate German Leitweg-ID format and ISO/IEC 7064 MOD 97-10 check digit. |
| `convert_pdf_to_einvoice` | API Key | Convert a PDF invoice into validated `XRECHNUNG`, `ZUGFERD`, or `CII`. |
| `convert_json_to_einvoice` | API Key | Deterministically build a validated e-invoice from canonical JSON (`invoice://schemas/canonical-v1`). |
| `get_conversion_result` | API Key | Retrieve the validated XML or hybrid PDF artifact for a conversion task. |

### MCP Resources & Prompts
- **Resources:** `invoice://schemas/canonical-v1`, `invoice://guide/quickstart`
- **Prompts:** `validate-and-fix-einvoice`, `convert-pdf-to-einvoice`

---

## Bundled Agent Skills (`SKILL.md`)

- [`skills/invoice-converter/SKILL.md`](skills/invoice-converter/SKILL.md) — validate, debug, and convert single European e-invoices with official KoSIT rules.
- [`skills/validate-and-convert-folder/SKILL.md`](skills/validate-and-convert-folder/SKILL.md) — audit an entire local invoice folder (`./invoices/`), flag blocking KoSIT errors, and convert missing PDFs into validated XRechnung/ZUGFeRD e-invoices with human confirmation.

---

## Glama MCP Registry

Try Invoice Converter directly from its [Glama MCP server listing](https://glama.ai/mcp/servers/FelixGraeber/invoice-converter-mcp) before installing:

- Browse the server's tools and check its quality score.
- Test the server online using [Glama MCP Inspector](https://glama.ai/mcp/inspector).

<a href="https://glama.ai/mcp/servers/FelixGraeber/invoice-converter-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/FelixGraeber/invoice-converter-mcp/badge" alt="Invoice Converter MCP server" />
</a>

---

## Open Data & Documentation
- **Agent landing page & tool schemas:** [mcp.invoice-converter.com/agents](https://mcp.invoice-converter.com/agents)
- **Cursor & Claude Code MCP Guide:** [invoice-converter.com/en/resources/cursor-claude-code-mcp](https://www.invoice-converter.com/en/resources/cursor-claude-code-mcp)
- **n8n E-Invoice Automation Guide & Template:** [invoice-converter.com/en/resources/n8n-einvoice-automation](https://www.invoice-converter.com/en/resources/n8n-einvoice-automation)
- **Developer API & OpenAPI 3.1:** [invoice-converter.com/en/developer-api](https://www.invoice-converter.com/en/developer-api)
- **Claude Connector Guide:** [invoice-converter.com/en/resources/claude-connector](https://www.invoice-converter.com/en/resources/claude-connector)
- **EU E-Invoicing Mandates Dataset (CC BY 4.0):** [JSON](https://www.invoice-converter.com/data/e-invoicing-mandates.json) · [CSV](https://www.invoice-converter.com/data/e-invoicing-mandates.csv) · [Calendar (.ics)](https://www.invoice-converter.com/calendar/en/all.ics)
- **LLM index:** [invoice-converter.com/llms.txt](https://www.invoice-converter.com/llms.txt)

## License

MIT — Sine Aspera Ad Astra GmbH
