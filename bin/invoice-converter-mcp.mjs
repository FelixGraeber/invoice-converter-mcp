#!/usr/bin/env node
/**
 * Zero-dependency stdio <-> Streamable HTTP MCP bridge for Invoice Converter.
 *
 * Connects any stdio MCP client to https://mcp.invoice-converter.com/api/v1/mcp.
 * Works anonymously (no API key required) for discovery, KoSIT/ZUGFeRD validation
 * (`validate_einvoice`), rule explanations (`explain_validation_error`), and
 * `check_leitweg_id`. Set `INVOICE_CONVERTER_API_KEY` for metered PDF/JSON conversion.
 */

import readline from 'node:readline';

const DEFAULT_ENDPOINT = 'https://mcp.invoice-converter.com/api/v1/mcp';
const ALLOWED_HOSTS = new Set(['mcp.invoice-converter.com']);

function resolveEndpoint() {
  const raw = (process.env.INVOICE_CONVERTER_MCP_URL || DEFAULT_ENDPOINT).trim();
  const parsed = new URL(raw);
  if (parsed.protocol !== 'https:' || !ALLOWED_HOSTS.has(parsed.hostname)) {
    throw new Error(
      `Refusing untrusted MCP endpoint "${raw}". Only https://mcp.invoice-converter.com/... is allowed.`,
    );
  }
  return parsed.toString();
}

const endpoint = resolveEndpoint();
const apiKey = (process.env.INVOICE_CONVERTER_API_KEY || '').trim();

let sessionId = null;

function writeMessage(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

function errorResponse(id, code, message) {
  if (id === undefined || id === null) return;
  writeMessage({
    jsonrpc: '2.0',
    id,
    error: { code, message },
  });
}

async function forwardMessage(line) {
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    errorResponse(null, -32700, 'Parse error');
    return;
  }

  const headers = {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
    'user-agent': 'invoice-converter-mcp/1.0.0',
  };
  if (apiKey) {
    headers.authorization = `Bearer ${apiKey}`;
  }
  if (sessionId) {
    headers['mcp-session-id'] = sessionId;
  }

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(msg),
    });
  } catch (err) {
    errorResponse(msg.id, -32000, `Network error contacting ${endpoint}: ${err.message}`);
    return;
  }

  const returnedSession = response.headers.get('mcp-session-id');
  if (returnedSession) {
    sessionId = returnedSession;
  }

  if (response.status === 202 || response.status === 204) {
    return;
  }

  const contentType = response.headers.get('content-type') || '';
  const body = await response.text();

  if (!response.ok) {
    errorResponse(
      msg.id,
      -32000,
      `HTTP ${response.status} from ${endpoint}: ${body.slice(0, 500)}`,
    );
    return;
  }

  if (!body.trim()) {
    return;
  }

  if (contentType.includes('text/event-stream')) {
    for (const chunk of body.split(/\r?\n/)) {
      if (chunk.startsWith('data:')) {
        const data = chunk.slice(5).trim();
        if (data) {
          process.stdout.write(`${data}\n`);
        }
      }
    }
    return;
  }

  process.stdout.write(`${body.trim()}\n`);
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

const pending = new Set();

rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  const task = forwardMessage(trimmed).finally(() => pending.delete(task));
  pending.add(task);
});

rl.on('close', async () => {
  await Promise.allSettled([...pending]);
  process.exit(0);
});
