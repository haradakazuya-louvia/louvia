/**
 * ダーク背景セクション共通の背景レイヤー。
 *
 * 機械的なグリッド線をやめ、社名の由来（「楼」＝高くそびえる建物／「道」＝道のり）を
 * 抽象化したオリジナルの背景に置き換えている。
 *   1. 柔らかいラジアルライト（ブルー主体・イエローの差し色）
 *   2. 遠景の微光（星のような粒）
 *   3. 右上へ向かって少しずつ高くなるビル群のシルエット（2層）と、
 *      その上を緩やかに昇っていく「道」のライン
 *
 * 外部素材は使用しておらず、すべて自前のSVG/CSSで構成している（ライセンス上の制約なし）。
 * 形状はモジュール読み込み時に決定論的な擬似乱数で一度だけ生成するため、
 * サーバー/クライアントで結果が一致する（サーバーコンポーネントからも使える）。
 *
 * `offset` を渡すと層ごとに速度差のあるパララックスになる（クライアント側で計算した値を渡す）。
 */

/** 決定論的な擬似乱数（mulberry32）。SSRとCSRで同じ形になるようにするため */
function createRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VIEW_W = 1440;
const VIEW_H = 400;

type Building = {
  x: number;
  w: number;
  h: number;
  /** 窓明かり（近景のみ） */
  lights: { x: number; y: number }[];
};

/** 左から右へ少しずつ高くなっていくビル群を生成する */
function buildSkyline(options: {
  seed: number;
  minW: number;
  maxW: number;
  gap: number;
  baseH: number;
  jitter: number;
  /** 右端までに上がる高さ */
  rise: number;
  withLights: boolean;
}): Building[] {
  const { seed, minW, maxW, gap, baseH, jitter, rise, withLights } = options;
  const rand = createRandom(seed);
  const buildings: Building[] = [];

  let x = -40;
  while (x < VIEW_W + 40) {
    const w = minW + rand() * (maxW - minW);
    const progress = Math.min(1, Math.max(0, (x + w / 2) / VIEW_W));
    // 直線的に上げると単調なので、緩いイージングで有機的に
    const eased = progress * progress * (3 - 2 * progress);
    const h = baseH + eased * rise + (rand() - 0.5) * jitter;

    const lights: { x: number; y: number }[] = [];
    if (withLights && w > 46) {
      const cols = Math.max(2, Math.floor((w - 16) / 16));
      const rows = Math.max(2, Math.floor((h - 24) / 22));
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          if (rand() > 0.16) continue;
          lights.push({
            x: 10 + c * 16,
            y: VIEW_H - h + 18 + r * 22,
          });
        }
      }
    }

    buildings.push({ x, w, h: Math.max(24, h), lights });
    x += w + gap * (0.5 + rand());
  }

  return buildings;
}

const farBuildings = buildSkyline({
  seed: 20260819,
  minW: 16,
  maxW: 40,
  gap: 12,
  baseH: 44,
  jitter: 34,
  rise: 96,
  withLights: false,
});

const nearBuildings = buildSkyline({
  seed: 71351,
  minW: 44,
  maxW: 96,
  gap: 18,
  baseH: 56,
  jitter: 46,
  rise: 128,
  withLights: true,
});

/** 上空の微光（星のような粒） */
const sparks = (() => {
  const rand = createRandom(4423);
  return Array.from({ length: 34 }, () => ({
    x: rand() * 100,
    y: rand() * 78,
    r: 1.2 + rand() * 1.6,
    o: 0.1 + rand() * 0.3,
  }));
})();

export default function SkylineBackdrop({
  variant = "center",
  offset = 0,
}: {
  /** "top" はページ上部のヘッダー向け（光を上寄りに、少し強めに） */
  variant?: "center" | "top";
  /** パララックス量の基準となるスクロール量(px) */
  offset?: number;
}) {
  const lights =
    variant === "top"
      ? "radial-gradient(62rem 42rem at 10% -18%, rgba(37,99,235,0.46), transparent 66%), radial-gradient(48rem 34rem at 88% -4%, rgba(30,64,175,0.40), transparent 64%), radial-gradient(34rem 24rem at 74% 108%, rgba(250,204,21,0.11), transparent 62%)"
      : "radial-gradient(56rem 38rem at 6% 2%, rgba(37,99,235,0.36), transparent 66%), radial-gradient(46rem 32rem at 94% 98%, rgba(30,64,175,0.32), transparent 63%), radial-gradient(30rem 22rem at 62% 6%, rgba(250,204,21,0.09), transparent 62%)";

  const skylineOpacity = variant === "top" ? 0.9 : 0.7;
  const uid = variant === "top" ? "sb-top" : "sb-center";

  return (
    <>
      {/* 1. 柔らかい光のレイヤー */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30"
        style={{
          transform: `translate3d(0, ${offset * 0.34}px, 0)`,
          backgroundImage: lights,
        }}
      />

      {/* 2. 斜めにたなびくヘイズ（グリッドの代わりの控えめなテクスチャ） */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[25]"
        style={{
          transform: `translate3d(0, ${offset * 0.24}px, 0)`,
          backgroundImage:
            "linear-gradient(115deg, transparent 18%, rgba(191,219,254,0.055) 38%, transparent 52%), linear-gradient(72deg, transparent 46%, rgba(147,197,253,0.045) 64%, transparent 78%)",
        }}
      />

      {/* 3. ビル群のシルエットと「道」のライン */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[78%]"
        style={{ transform: `translate3d(0, ${offset * 0.08}px, 0)` }}
      >
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
          style={{ opacity: skylineOpacity }}
        >
          <defs>
            <linearGradient id={`${uid}-far`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id={`${uid}-near`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id={`${uid}-path`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
              <stop offset="35%" stopColor="#60a5fa" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#facc15" stopOpacity="0.5" />
            </linearGradient>
            {/* 下から上へ溶けるように消えるマスク */}
            <linearGradient id={`${uid}-fade`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#fff" stopOpacity="1" />
              <stop offset="70%" stopColor="#fff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id={`${uid}-mask`}>
              <rect
                x="0"
                y="0"
                width={VIEW_W}
                height={VIEW_H}
                fill={`url(#${uid}-fade)`}
              />
            </mask>
          </defs>

          <g mask={`url(#${uid}-mask)`}>
            {/* 遠景 */}
            <g fill={`url(#${uid}-far)`}>
              {farBuildings.map((b, i) => (
                <rect
                  key={`f${i}`}
                  x={b.x}
                  y={VIEW_H - b.h}
                  width={b.w}
                  height={b.h}
                  rx="1.5"
                />
              ))}
            </g>

            {/* 「道」— 左下から右上へ緩やかに昇っていくライン */}
            <path
              d={`M -60 ${VIEW_H - 34} C 300 ${VIEW_H - 70}, 520 ${VIEW_H - 150}, 820 ${VIEW_H - 196} S 1240 ${VIEW_H - 268}, ${VIEW_W + 60} ${VIEW_H - 322}`}
              fill="none"
              stroke={`url(#${uid}-path)`}
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* 近景 */}
            <g fill={`url(#${uid}-near)`}>
              {nearBuildings.map((b, i) => (
                <rect
                  key={`n${i}`}
                  x={b.x}
                  y={VIEW_H - b.h}
                  width={b.w}
                  height={b.h}
                  rx="2"
                />
              ))}
            </g>

            {/* 窓明かり */}
            <g fill="#facc15" opacity="0.3">
              {nearBuildings.map((b, i) =>
                b.lights.map((l, j) => (
                  <rect
                    key={`l${i}-${j}`}
                    x={b.x + l.x}
                    y={l.y}
                    width="3"
                    height="4"
                    rx="0.6"
                  />
                )),
              )}
            </g>
          </g>
        </svg>
      </div>

      {/* 4. 上空の微光 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
        style={{ transform: `translate3d(0, ${offset * 0.2}px, 0)` }}
      >
        {sparks.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-sky-100"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.r}px`,
              height: `${s.r}px`,
              opacity: s.o,
            }}
          />
        ))}
      </div>
    </>
  );
}
