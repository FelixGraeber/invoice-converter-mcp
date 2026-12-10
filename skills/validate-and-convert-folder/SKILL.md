---
name: validate-and-convert-folder
description: Batch-validate every e-invoice XML/ZUGFeRD PDF in a local folder with Invoice Converter's free official KoSIT validator and convert missing or unvalidated invoice PDFs into compliant XRechnung, ZUGFeRD, UBL, or CII e-invoices.
---

# Validate and Convert an Invoice Folder

Use this skill when the user points you at a local folder of invoices (for example `./invoices/`, `./ausgang/`, or `./outgoing/`) and wants to audit compliance and convert missing PDFs into valid European e-invoices.

## Prerequisites

- **Validation (free, no account needed):** connect `https://mcp.invoice-converter.com/api/v1/mcp` (or `npx -y invoice-converter-mcp`) for `validate_einvoice`, `explain_validation_error`, and `check_leitweg_id`.
- **PDF conversion (account required):**
  - **Interactive OAuth 2.1 (recommended for Claude Code, Cursor, VS Code, Windsurf, Codex):** connect `https://mcp.invoice-converter.com/mcp` (`claude mcp add --transport http invoice-converter https://mcp.invoice-converter.com/mcp`). Includes 1 free connected-assistant conversion per account, then uses your active subscription or conversion credits.
  - **Automated / API Key (Team/Business/Enterprise):** pass `Authorization: Bearer ${INVOICE_CONVERTER_API_KEY}` to `https://mcp.invoice-converter.com/api/v1/mcp` (or multipart REST at `https://www.invoice-converter.com/api/v1/invoices:convert` for PDFs larger than ~700 KB).

## Step-by-Step Workflow

### 1. Inventory the folder (read-only)
1. List all `.xml` and `.pdf` files in the target folder (non-destructive; never overwrite originals).
2. Group pairs by stem (for example `RE-2026-001.pdf` + `RE-2026-001.xml`).
3. Present a concise inventory table: standalone XMLs, paired PDF+XMLs, and PDFs without a matching XML.

### 2. Validate every existing XML and candidate hybrid PDF (free)
1. For each `.xml` file, read UTF-8 text and call `validate_einvoice`.
2. For each `.pdf` file that may already contain embedded ZUGFeRD/Factur-X XML, check whether it validates via `validate_einvoice` (base64 PDF if `<= 700 KB` JSON limit) or note that it has no valid embedded e-invoice XML.
3. For every blocking failure, inspect `rule_id`, `xpath`, `expected`, `actual`, and `fix_hint` (and call `explain_validation_error` for unfamiliar KoSIT/Schematron rules such as `BR-DE-15` or `BR-CO-10`).
4. Report a summary table: `File | Detected Format | Status | Blocking Errors | Warnings`.

### 3. Convert missing or invalid PDFs (human-confirmed)
- **Never promise zero-review conversion and never invent missing business facts** (tax IDs, IBANs, Leitweg-IDs, delivery dates, VAT exemptions).
- **Via interactive OAuth MCP (`https://mcp.invoice-converter.com/mcp`):**
  1. Call `get_plugin_account_status` once to check plan, credits, and connected company.
  2. For each PDF the user approves to convert:
     - Call `create_invoice_upload_link` and let the user upload the PDF (or use the External API multipart upload if an API key is configured).
     - Poll `get_invoice_upload` and read `get_invoice_review`.
     - Show key extracted fields (seller, buyer, invoice number, dates, totals, VAT breakdown) and **all findings** (including server-derived fields).
     - Apply only user-confirmed corrections via `validate_invoice_review`.
     - Generate the final validated file with `generate_invoice_artifact` **only after the user confirms** and **zero blocking findings remain**.
- **Via External API Key (`https://mcp.invoice-converter.com/api/v1/mcp` or REST):**
  1. Submit PDFs with explicit target format (`XRECHNUNG`, `ZUGFERD`, or `CII`).
  2. Poll `get_conversion_result`.
  3. Route any `review_required` or `failed` invoice to the user for manual review rather than ignoring blocking findings.

### 4. Write outputs safely
- Save newly generated `.xml` or `.zugferd.pdf` files alongside the originals using an explicit suffix (for example `<stem>.xrechnung.xml` or `<stem>.zugferd.pdf`) or into a dedicated `validated/` subfolder.
- Re-verify generated files if modified locally and print a final batch summary (total checked, already valid, newly converted, needs manual attention).
