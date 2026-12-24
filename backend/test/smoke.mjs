import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import assert from "node:assert/strict";

const port = 18787;
const origin = "https://luizzsw21-del.github.io";
const child = spawn(process.execPath, ["server.mjs"], {
  cwd: new URL("../backend/", import.meta.url),
  env: { ...process.env, PORT: String(port), OPENAI_API_KEY: "", ALLOWED_ORIGINS: origin },
  stdio: "ignore"
});
const base = `http://127.0.0.1:${port}`;

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try { return await fetch(base + "/health"); } catch { await delay(150); }
  }
  throw new Error("Servidor não iniciou no tempo esperado.");
}

try {
  const health = await waitForServer();
  assert.equal(health.status, 200);
  const status = await health.json();
  assert.equal(status.ok, true);
  assert.equal(status.aiConfigured, false);

  const preflight = await fetch(base + "/api/tutor", {
    method: "OPTIONS",
    headers: { Origin: origin, "Access-Control-Request-Method": "POST" }
  });
  assert.equal(preflight.status, 204);

  const noContext = await fetch(base + "/api/lesson", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify({ course: "PMPA", topic: "Direito Constitucional" })
  });
  assert.equal(noContext.status, 422);

  const noKey = await fetch(base + "/api/tutor", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify({ course: "PMPA", message: "Explique o tema" })
  });
  assert.equal(noKey.status, 502);
  const error = await noKey.json();
  assert.match(error.error, /OPENAI_API_KEY/);

  console.log("OK: health, CORS, validação de contexto e ausência segura de chave.");
} finally {
  child.kill("SIGTERM");
}
