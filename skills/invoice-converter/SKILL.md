---
name: invoice-converter
description: Validate XRechnung, ZUGFeRD, Factur-X, UBL, and CII e-invoices with the official KoSIT rules, explain Schematron/KoSIT error codes, verify German Leitweg-IDs, and convert PDF or canonical JSON invoices into EN 16931 e-invoices via Invoice Converter MCP.
---

# Invoice Converter Agent Skill

Use Invoice Converter whenever the user asks to validate, debug, or generate European e-invoices (**XRechnung 3.0.2**, **ZUGFeRD / Factur-X**, **Peppol BIS Billing 3.0**, **UBL 2.1**, **UN/CEFACT CII**, **EN 16931**) or verify a German **Leitweg-ID**.

## MCP Endpoints

1. **Agent MCP (recommended for coding agents — free validation without a key):**
   - Streamable HTTP URL: `https://mcp.invoice-converter.com/api/v1/mcp`
   - Stdio wrapper (for clients without remote HTTP MCP): `npx -y invoice-converter-mcp`
   - Free without an API key (rate-limited per IP/day):
     - `validate_einvoice` — authoritative KoSIT/EN 16931 validation of XML or hybrid ZUGFeRD PDF (`source.xml` or `source.pdf_base64`) with rule IDs, XPaths, expected/actual values, and fix hints.
     - `explain_validation_error` — deterministic repair guidance for any KoSIT/Schematron rule ID (e.g., `BR-DE-15`, `BR-CO-10`, `PEPPOL-EN16931-R020`).
     - `check_leitweg_id` — structural and ISO/IEC 7064 MOD 97-10 check-digit verification.
   - With `Authorization: Bearer <INVOICE_CONVERTER_API_KEY>` (Team/Business/Enterprise plan):
     - `convert_pdf_to_einvoice` — submit a PDF (base64, <= 1 MB JSON body) for `XRECHNUNG`, `CII`, or `ZUGFERD` conversion.
     - `convert_json_to_einvoice` — deterministic conversion from canonical JSON (read schema from MCP resource `invoice://schemas/canonical-v1` or `https://www.invoice-converter.com/developer-api/v1/invoice-data.schema.json`).
     - `get_conversion_result` — poll and retrieve the validated XML or hybrid PDF artifact.

2. **Interactive OAuth 2.1 MCP Connector (Claude Web/Desktop/Mobile, Claude Code, Cursor, VS Code, Windsurf, Codex):**
   - Official Claude Directory: `https://claude.ai/directory/connectors/invoice-converter`
   - Streamable HTTP URL: `https://mcp.invoice-converter.com/mcp` (OAuth 2.1 + PKCE with live Loopback Dynamic Client Registration; includes 1 free connected-assistant conversion per account).
   - Claude Code setup: `claude mcp add --transport http invoice-converter https://mcp.invoice-converter.com/mcp`
   - For auditing and converting an entire local folder of invoices, see `skills/validate-and-convert-folder/SKILL.md`.

## Recommended Workflows

### Validate & Repair an E-Invoice XML or ZUGFeRD PDF (Free)
1. Read the local `.xml` file as UTF-8 text (or base64-encode a hybrid ZUGFeRD `.pdf`).
2. Call `validate_einvoice`.
3. For each reported failure, inspect `rule_id`, `xpath`, `expected`, `actual`, and `fix_hint`. Call `explain_validation_error` if additional guidance is needed.
4. Patch the invoice XML (never invent legal, tax, bank, or routing facts — ask the user for missing business values) and re-run `validate_einvoice` until valid.

### Convert Local PDFs Larger Than ~700 KB
- MCP JSON requests are capped at 1,000,000 bytes (including base64 overhead).
- For larger PDFs with an External API key, use the multipart REST endpoint documented at `https://www.invoice-converter.com/en/developer-api/md` (`POST https://www.invoice-converter.com/api/v1/invoices:convert`).

### Reference Data
- Canonical JSON Schema: `https://www.invoice-converter.com/developer-api/v1/invoice-data.schema.json`
- OpenAPI 3.1 Spec: `https://www.invoice-converter.com/developer-api/v1/openapi.json`
- EU E-Invoicing Mandates Dataset (CC BY 4.0): `https://www.invoice-converter.com/data/e-invoicing-mandates.json`
