"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  cartCount,
  cartTotal,
  subscribeCart,
  getCartSnapshot,
  getCartServerSnapshot,
} from "@/lib/cart";

/**
 * 「カートに N点 入っています」の帯
 *
 * 買い足しのためにカート画面から一覧へ出た人の、もどり道。
 * これが無いと、一覧に出た時点でカートへの経路が無くなり、
 * 商品を1つ開いて固定バーから戻るしかなくなる。
 *
 * 空のときは何も描かない。買い物が始まっていない人に
 * カートの話をしても、迷いを増やすだけ。
 * SSR では必ず0点（localStorage が無い）なので初回HTMLには出ない。
 */
export default function CartBar() {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot
  );

  const count = cartCount(items);
  if (count === 0) return null;

  return (
    <Link href="/cart" className="dg-cartbar">
      <span className="t">
        {/*
          1行目は必ず <span> で包む。親が flex なので、包まないと
          「カートに」「1点」「入っています」が別々の要素として縦に積まれる。
        */}
        <span className="l1">
          カートに<b>{count}点</b>入っています
        </span>
        <small>¥{cartTotal(items).toLocaleString()}　税込</small>
      </span>
      <span className="go">
        カートを見る
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
