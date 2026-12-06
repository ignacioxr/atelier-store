"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { HeartIcon } from "@/components/icons";
import { StockStatus } from "@/components/product/stock-status";
import { LOW_STOCK_THRESHOLD, stockState, type Variant } from "@/lib/catalog";

type Props = {
  productName: string;
  variants: Variant[];
  oneSize: boolean;
};

/**
 * Size selection, stock messaging and bag / wishlist actions.
 * UI only for now: "Add to bag" and the wishlist toggle keep local state
 * until a cart backend exists.
 */
export function PurchasePanel({ productName, variants, oneSize }: Props) {
  const id = useId();
  const [size, setSize] = useState<string | null>(oneSize ? variants[0].size : null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const total = variants.reduce((sum, v) => sum + v.stock, 0);
  const soldOut = total === 0;
  const selected = variants.find((v) => v.size === size);

  const status = (() => {
    if (soldOut) return <StockStatus state="sold-out">Sold out</StockStatus>;
    if (!selected) {
      const someSoldOut = variants.some((v) => v.stock === 0);
      return (
        <StockStatus state="in-stock">
          In stock{someSoldOut ? ", some sizes sold out" : ""}
        </StockStatus>
      );
    }
    const state = stockState(selected.stock);
    const inSize = oneSize ? "" : ` in size ${selected.size}`;
    return state === "low-stock" ? (
      <StockStatus state="low-stock">
        Only {selected.stock} left{inSize}
      </StockStatus>
    ) : (
      <StockStatus state="in-stock">In stock{inSize}. Ships in 1–2 business days</StockStatus>
    );
  })();

  function addToBag() {
    if (!selected) {
      setError(true);
      document.getElementById(`${id}-sizes`)?.querySelector<HTMLInputElement>("input:enabled")?.focus();
      return;
    }
    setAdded(selected.size);
  }

  return (
    <div className="space-y-6">
      {oneSize ? (
        <p className="caption">One size</p>
      ) : (
        <fieldset
          id={`${id}-sizes`}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={error || undefined}
          disabled={soldOut}
        >
          <legend className="label float-left mb-3">Size</legend>
          <Link href="/size-guide" className="caption link float-right">
            Size guide
          </Link>
          <div className="clear-both grid grid-cols-5 gap-2">
            {variants.map((v) => {
              const out = v.stock === 0;
              const low = !out && v.stock <= LOW_STOCK_THRESHOLD;
              return (
                <label
                  key={v.size}
                  className="relative flex min-h-control cursor-pointer items-center justify-center border px-1 text-xs tracking-wide transition-colors duration-300 ease-luxe hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline has-focus-visible:outline-offset-2 has-focus-visible:outline-ink has-disabled:cursor-not-allowed has-disabled:text-subtle has-disabled:line-through has-disabled:hover:border-line"
                >
                  <input
                    type="radio"
                    name={`${id}-size`}
                    value={v.size}
                    className="sr-only"
                    disabled={out}
                    checked={size === v.size}
                    onChange={() => {
                      setSize(v.size);
                      setError(false);
                      setAdded(null);
                    }}
                  />
                  {v.size}
                  {low && (
                    <span aria-hidden="true" className="absolute top-1.5 right-1.5 size-1 rounded-full bg-sale" />
                  )}
                  <span className="sr-only">{out ? ", sold out" : low ? ", low stock" : ""}</span>
                </label>
              );
            })}
          </div>
          {error && (
            <p id={`${id}-error`} className="caption mt-3 text-error">
              Select a size to continue.
            </p>
          )}
        </fieldset>
      )}

      <div aria-live="polite">{status}</div>

      <div className="space-y-3">
        {soldOut ? (
          <>
            <button type="button" className="btn btn-primary btn-block" disabled>
              Sold out
            </button>
            <Link href="/client-services" className="btn btn-secondary btn-block">
              Contact client services
            </Link>
          </>
        ) : (
          <button type="button" className="btn btn-primary btn-block" onClick={addToBag}>
            Add to bag
          </button>
        )}
        <button
          type="button"
          className="btn btn-secondary btn-block"
          aria-pressed={saved}
          onClick={() => setSaved((s) => !s)}
        >
          <HeartIcon className={`size-4 ${saved ? "fill-current" : ""}`} />
          {saved ? "Saved to wishlist" : "Add to wishlist"}
        </button>
      </div>

      {added && (
        <div role="status" className="flex items-center justify-between gap-4 border border-ink px-4 py-3">
          <p className="text-sm">
            Added to your bag: {productName}
            {oneSize ? "" : `, size ${added}`}
          </p>
          <Link href="/bag" className="label link shrink-0">
            View bag
          </Link>
        </div>
      )}
    </div>
  );
}
