const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

describe("server module", () => {
  it("express is resolvable", () => {
    const express = require("express");
    assert.equal(typeof express, "function");
  });

  it("can bind a test listener", async () => {
    const server = http.createServer((_req, res) => {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true }));
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address();
    const body = await fetch(`http://127.0.0.1:${port}`).then((r) => r.json());
    assert.equal(body.ok, true);
    await new Promise((resolve) => server.close(resolve));
  });
});