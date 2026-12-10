# Invoice Converter MCP & Agent Kit

Authoritative **KoSIT XRechnung 3.0.2**, **ZUGFeRD / Factur-X**, **Peppol BIS Billing 3.0**, **UBL 2.1**, and **CII (EN 16931)** e-invoice validation and conversion for AI assistants and coding agents.

- **Free out of the box (no API key required):** `validate_einvoice`, `explain_validation_error`, and `check_leitweg_id` (rate-limited per IP/day).
- **1-Click in Claude:** [Claude Connectors Directory — Invoice Converter](https://claude.ai/directory/connectors/invoice-converter) (OAuth 2.1, includes 1 free connected-assistant conversion per account).
- **Metered PDF & Canonical JSON Conversion:** Pass your External API Bearer key from [invoice-converter.com/en/developer-api](https://www.invoice-converter.com/en/developer-api).

---

## Quickstart: Connect in 10 Seconds (No API Key Needed for Validation)

### Remote Streamable HTTP (Claude Code, Cursor, VS Code, Windsurf, Codex)

Add to `.mcp.json` / MCP client config:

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

## Agent Skill (`SKILL.md`)

Install the bundled skill (`skills/invoice-converter/SKILL.md`) in Claude Code, Codex, or Cursor so your coding agent automatically validates e-invoices and repairs KoSIT errors using the official rules.

---

## Open Data & Documentation
- **Agent landing page & tool schemas:** [mcp.invoice-converter.com/agents](https://mcp.invoice-converter.com/agents)
- **Developer API & OpenAPI 3.1:** [invoice-converter.com/en/developer-api](https://www.invoice-converter.com/en/developer-api)
- **Claude Connector Guide:** [invoice-converter.com/en/resources/claude-connector](https://www.invoice-converter.com/en/resources/claude-connector)
- **EU E-Invoicing Mandates Dataset (CC BY 4.0):** [JSON](https://www.invoice-converter.com/data/e-invoicing-mandates.json) · [CSV](https://www.invoice-converter.com/data/e-invoicing-mandates.csv) · [Calendar (.ics)](https://www.invoice-converter.com/calendar/en/all.ics)
- **LLM index:** [invoice-converter.com/llms.txt](https://www.invoice-converter.com/llms.txt)

## License

MIT — Sine Aspera Ad Astra GmbH
