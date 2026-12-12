import Link from "next/link";
import { LINE_ADD_FRIEND_URL, LINE_BASIC_ID } from "@/lib/line";

/**
 * ブランド共通パーツ
 *
 * 店内の印刷物（鉢ラベル・卓上サイン・棚差しカード）と同じ語彙で組む。
 * 猫マークは青の線画、見出しには必ず小さな英文を添える。
 */

/* ---------------------------------------------------------------------------
   細線アイコン。印刷物の作図と同じ 1.5px 相当・丸端
   --------------------------------------------------------------------------- */

type IconProps = { size?: number; className?: string };

const svg = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true,
});

/** 日あたり */
export const SunIcon = ({ size = 17, className }: IconProps) => (
  <svg {...svg(size, className)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" />
  </svg>
);

/** 水やり */
export const DropIcon = ({ size = 17, className }: IconProps) => (
  <svg {...svg(size, className)}>
    <path d="M12 3.5c3.2 3.6 5 6.3 5 8.8a5 5 0 0 1-10 0c0-2.5 1.8-5.2 5-8.8z" />
  </svg>
);

/** 鉢 */
export const PotIcon = ({ size = 17, className }: IconProps) => (
  <svg {...svg(size, className)}>
    <path d="M5 8h14l-1.4 11.2a1.6 1.6 0 0 1-1.6 1.4H8a1.6 1.6 0 0 1-1.6-1.4z" />
    <path d="M4 8h16" />
    <path d="M12 8V5.5" />
  </svg>
);

/** 買い足す */
export const PlusIcon = ({ size = 17, className }: IconProps) => (
  <svg {...svg(size, className)}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);

/** 植物（写真が無いときのプレースホルダ・サムネイル） */
export const PlantIcon = ({ size = 28, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M39 94h42l-5 20H44z" />
    <path d="M60 94V50" />
    <path d="M60 72c-15-2-24-13-24-26 13 0 24 9 24 26z" />
    <path d="M60 62c15-2 24-13 24-26-13 0-24 9-24 26z" />
  </svg>
);

/** スマホ（買い方の手順） */
export const PhoneIcon = ({ size = 22, className }: IconProps) => (
  <svg {...svg(size, className)}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2" />
    <path d="M10 6h4M10 9.5h4M10 13h2.5" />
  </svg>
);

/** 決済端末 */
export const TerminalIcon = ({ size = 22, className }: IconProps) => (
  <svg {...svg(size, className)}>
    <rect x="4" y="4" width="11" height="16" rx="2" />
    <path d="M4 8.5h11" />
    <path d="M7.5 12.5h4M7.5 15.5h2.5" />
    <path d="M17.8 9.4a4 4 0 0 1 0 5.2M20 7.4a7 7 0 0 1 0 9.2" />
  </svg>
);

/** 持ち帰り袋 */
export const BagIcon = ({ size = 22, className }: IconProps) => (
  <svg {...svg(size, className)}>
    <path d="M5.5 7.5h13l-1 13h-11z" />
    <path d="M9 7.5V5a3 3 0 0 1 6 0v2.5" />
  </svg>
);

/** 注意（現金不可・エラー） */
export const WarnIcon = ({ size = 16, className }: IconProps) => (
  <svg {...svg(size, className)}>
    <circle cx="12" cy="12" r="9.2" />
    <path d="M12 7.6v5.4" />
    <path d="M12 16.4h.01" />
  </svg>
);

/* ---------------------------------------------------------------------------
   ヘッダー・フッター
   --------------------------------------------------------------------------- */

/**
 * ヘッダー
 *
 * 画面上部に貼り付く。無人店では店員に聞けないので、
 * 「相談できる」入口だけはスクロール位置に関係なく出しておく。
 * 掲出場所（JR佐賀駅）はここを譲り、各ページの見出しの下に置いている（PlaceLine）。
 *
 * hideLine: 決済中の画面だけ true。端末側に5分の制限があり、
 * その最中にLINEアプリへ移られると決済が宙に浮くため、出さない。
 */
export function ShopHeader({
  backHref,
  hideLine,
}: {
  backHref?: string;
  hideLine?: boolean;
}) {
  return (
    <header className="dg-head">
      {backHref && (
        <Link href={backHref} className="back" aria-label="戻る">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 4.5L7.5 12l7.5 7.5" />
          </svg>
        </Link>
      )}

      <span className="brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mark" src="/brand/mark_blue.png" alt="" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="wordmark" src="/brand/wordmark_blue.png" alt="だいいちえんげいセンター" />
      </span>

      {hideLine ? (
        <p className="dg-place">JR佐賀駅</p>
      ) : (
        <a
          className="hd-line"
          href={LINE_ADD_FRIEND_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 3C6.9 3 2.8 6.3 2.8 10.4c0 3.6 3.1 6.6 7.3 7.3.3.1.7.2.8.5.1.3 0 .7 0 .9l-.1.8c0 .2-.2.9.8.5 1-.4 5.4-3.2 7.3-5.5 1.3-1.4 1.9-2.9 1.9-4.5C20.8 6.3 16.7 3 12 3z" />
          </svg>
          <span>LINEで相談する</span>
        </a>
      )}
    </header>
  );
}

/**
 * 掲出場所。ヘッダーをLINE相談に譲ったぶん、見出しの直下に小さく置く。
 * トップページは見出し自体が「JR佐賀駅の、ちいさな植物店。」なので使わない。
 */
export function PlaceLine({ center }: { center?: boolean }) {
  return <p className={center ? "dg-place-line center" : "dg-place-line"}>JR佐賀駅</p>;
}

export function ShopFooter() {
  return (
    <footer className="dg-foot">
      {/* 全ページ共通のLINE相談の入口（購入後に鉢のQRから戻ってきた人向け） */}
      <div className="dg-foot-line">
        <p className="lead">
          育て方に迷ったら、写真を送ってください
          <small>Ask us about plant care on LINE</small>
        </p>
        <a
          className="dg-btn-line"
          href={LINE_ADD_FRIEND_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5 1.1-.5 5.9-3.5 8.1-6C21.6 14.2 22 12.6 22 11c0-4.4-4.5-8-10-8z"
            />
          </svg>
          <span className="tx">
            LINEで相談する
            <small>友だち追加 {LINE_BASIC_ID}・相談無料</small>
          </span>
          <span className="chev" aria-hidden="true">›</span>
        </a>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="tagline"
        src="/brand/tagline_blue.png"
        alt="FLOWERS FOR YOUR LIFE, GREEN FOR YOUR HOME."
      />
      <p>
        有限会社 第一園芸センター（佐賀市南佐賀）
        <br />
        観葉植物 ／ セルフ販売 ／ 防犯カメラ録画中
      </p>
    </footer>
  );
}

/* ---------------------------------------------------------------------------
   アイブロウ行：猫マーク＋和文＋英文
   --------------------------------------------------------------------------- */

export function Eyebrow({ ja, en }: { ja: string; en?: string }) {
  return (
    <p className="dg-eyebrow">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cat" src="/brand/mark_blue.png" alt="" aria-hidden="true" />
      <span>{ja}</span>
      {en && <span className="en">{en}</span>}
    </p>
  );
}

/* ---------------------------------------------------------------------------
   現金不可の告知
   SPEC 絶対ルール1：鉢を手に取る前に分かる位置と大きさで必ず告知する。
   --------------------------------------------------------------------------- */

export function NoCashAlert() {
  return (
    <div className="dg-alert">
      <WarnIcon className="icon" />
      <p>
        <b>現金はつかえません。</b>
        カード・交通系IC・QRコード決済・電子マネーでお支払いください。
        <span className="en">Cashless only. No cash accepted.</span>
      </p>
    </div>
  );
}
