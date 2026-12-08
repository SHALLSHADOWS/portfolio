import assert from "node:assert/strict";
import test from "node:test";
import { contactEmailLink, sendContactMessage } from "../src/contact.mjs";

const data = { name: "Test", email: "visitor@example.com", company: "Projet A&B", message: "Bonjour\nUne idée ?" };

test("a 521 page is a failed submission, never a success", async () => {
  await assert.rejects(sendContactMessage(data, async () => new Response("Host error", { status: 521 })));
});

test("a 200 response still needs explicit submission confirmation", async () => {
  for (const result of [{ success: false }, { success: "false" }, {}]) {
    await assert.rejects(sendContactMessage(data, async () => Response.json(result)));
  }
  await assert.rejects(sendContactMessage(data, async () => new Response("<html>Unavailable</html>")));
});

test("successful submissions use AJAX and preserve reply-to", async () => {
  for (const success of [true, "true"]) {
    await sendContactMessage(data, async (url, options) => {
      assert.match(url, /\/ajax\//);
      assert.equal(options.method, "POST");
      assert.equal(JSON.parse(options.body)._replyto, data.email);
      return Response.json({ success });
    });
  }
});

test("network failures are not reported as delivered", async () => {
  await assert.rejects(sendContactMessage(data, async () => { throw new TypeError("Failed to fetch"); }));
});

test("fallback email preserves Unicode, newlines and special characters", () => {
  const link = contactEmailLink(data);
  const query = new URLSearchParams(link.split("?")[1]);
  assert.equal(query.get("subject"), "Contact portfolio : Projet A&B");
  assert.ok(query.get("body").startsWith(data.message));
  assert.ok(query.get("body").includes(data.email));
});
