import test from "node:test";
import assert from "node:assert/strict";
import { createJiti } from "jiti";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const jiti = createJiti(import.meta.url, { jsx: { runtime: "automatic" } });
const { SolanaFundingQuotes } = await jiti.import("../src/components/solana-funding-quotes.tsx");
const address = "6".repeat(44);
const render = (props) => renderToStaticMarkup(createElement(SolanaFundingQuotes, {
  enabled: true, selected: address, linked: address, ...props,
}));

test("requires explicit opt-in and the selected linked Solana wallet", () => {
  assert.equal(render({ enabled: false }), "");
  assert.equal(render({ linked: undefined }), "");
  assert.equal(render({ selected: "7".repeat(44) }), "");
  for (const invalid of ["", "0x" + "1".repeat(40), "invalid"]) {
    assert.equal(render({ selected: invalid, linked: invalid }), "");
  }
});

test("only fixed external quotes, with fee and destination checks before leaving", () => {
  const html = render({});
  assert.match(html, /<details[ >]/);
  assert.match(html, /Bitpont may earn/);
  assert.match(html, /receiving wallet/);
  assert.match(html, /Bridge Polygon USDC to Solana USDC/);
  assert.match(html, /SOL for fees/);
  assert.ok(!html.includes(address));
  assert.deepEqual([...html.matchAll(/href="([^"]+)"/g)].map(([, href]) => href), [
    "https://www.bitpont.com/swap/sol/usdc/#swap-workspace",
    "https://www.bitpont.com/bridge/polygon/usdc/solana/usdc/#bridgeTicket",
    "https://www.bitpont.com/bridge/polygon/usdc/solana/sol/#bridgeTicket",
  ]);
  assert.equal(html.match(/target="_blank" rel="noopener noreferrer"/g)?.length, 3);
});
