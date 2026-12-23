import { test } from "node:test";
import assert from "node:assert/strict";
import { submitLead } from "../lib/submit-lead.ts";
import config from "../next.config.mjs";

test("Pilot teklif gönderimi her iki dilde ve dolu honeypot ile ağ erişimi yapmadan reddedilir", async () => {
  const originalFetch = globalThis.fetch;
  let requests = 0;
  globalThis.fetch = async () => { requests++; throw new Error("Ağ erişimi yasak"); };
  try {
    const payload = { name: "Pilot Test", email: "test@example.invalid", phone: "", service: "Test", message: "", honeypot: "" };
    for (const dil of ["tr", "en"]) {
      for (const honeypot of ["", "bot"]) {
        assert.equal((await submitLead({ ...payload, honeypot }, dil)).ok, false);
      }
    }
    assert.equal(requests, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Pilot yanıtları form gönderimini, dış ağ bağlantılarını ve indekslemeyi kısıtlar", async () => {
  const [route] = await config.headers();
  const headers = Object.fromEntries(route.headers.map(({key, value}) => [key, value]));
  assert.match(headers["Content-Security-Policy"], /form-action 'none'/);
  assert.match(headers["Content-Security-Policy"], /connect-src 'self'/);
  assert.equal(headers["X-Robots-Tag"], "noindex, nofollow");
});
