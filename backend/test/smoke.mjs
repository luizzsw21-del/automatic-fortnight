import assert from "node:assert/strict";
import { once } from "node:events";

process.env.PORT = "0";
process.env.OPENAI_API_KEY = "";
process.env.ALLOWED_ORIGINS = "https://luizzsw21-del.github.io";
const { server } = await import("../server.mjs");
await once(server, "listening");
const address = server.address();
const base = `http://127.0.0.1:${address.port}`;
const origin = process.env.ALLOWED_ORIGINS;

try {
  const health = await fetch(base + "/health");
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
  assert.equal(noContext.status, 502);

  const noSummaryKey = await fetch(base + "/api/summary", { method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify({ course: "PMPA", topic: "Morfologia" }) });
  assert.equal(noSummaryKey.status, 502);

  const noMaterialsKey = await fetch(base + "/api/materials", { method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify({ course: "PMPA", topic: "Português — Morfologia", kind: "questions" }) });
  assert.equal(noMaterialsKey.status, 502);

  const noKey = await fetch(base + "/api/tutor", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify({ course: "PMPA", message: "Explique o tema" })
  });
  assert.equal(noKey.status, 502);
  const error = await noKey.json();
  assert.match(error.error, /OPENAI_API_KEY/);

  console.log("OK: health, CORS, tutor, aula, resumo, questões e ausência segura de chave.");
} finally {
  await new Promise(resolve => server.close(resolve));
}
