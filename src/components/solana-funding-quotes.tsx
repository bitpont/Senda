import { isSolanaAddress } from "../lib/genesis-ownership.mjs";

type Props = { enabled: boolean; selected: string; linked?: string };

export function SolanaFundingQuotes({ enabled, selected, linked }: Props) {
  if (!enabled || selected !== linked || !isSolanaAddress(selected)) return null;

  return (
    <details className="mt-4 rounded-2xl border border-white/10 p-3">
      <summary className="cursor-pointer text-sm font-semibold">Swap or bridge crypto to fund this wallet</summary>
      <p className="mt-2 text-xs text-muted">
        Bitpont opens in a new tab. Senda shares no address or amount. Check the receiving wallet on
        Solana mainnet, the minimum you’ll receive and all fees before signing there. Bitpont may earn
        a fee. Keep POL for a bridge from Polygon and SOL for payments on Solana.
      </p>
      <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
        <a className="rounded-full bg-white/10 px-3 py-3" target="_blank" rel="noopener noreferrer"
          href="https://www.bitpont.com/swap/sol/usdc/#swap-workspace">Swap SOL for USDC on Solana ↗</a>
        <a className="rounded-full bg-white/10 px-3 py-3" target="_blank" rel="noopener noreferrer"
          href="https://www.bitpont.com/bridge/polygon/usdc/solana/usdc/#bridgeTicket">Bridge Polygon USDC to Solana USDC ↗</a>
        <a className="rounded-full bg-white/10 px-3 py-3" target="_blank" rel="noopener noreferrer"
          href="https://www.bitpont.com/bridge/polygon/usdc/solana/sol/#bridgeTicket">Bridge Polygon USDC to SOL for fees ↗</a>
      </div>
    </details>
  );
}
