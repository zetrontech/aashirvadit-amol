import * as import_react from "react";
import * as import_jsx_runtime from "react/jsx-runtime";
import * as import_client from "react-dom/client";
import lottie from "lottie-web";
import {
  motion,
  AnimatePresence,
  useAnimate,
  stagger,
  useScroll,
  useTransform,
} from "framer-motion";
import weddingfloral_default from "./lottie/weddingfloral.json";
import invite from "./invite.js";
import "./styles.css";
import "./extra.css";
import { Shloka, AMonogram, DaysToGo, RsvpContacts, Credit, TapHint } from "./extras.jsx";
const import_lottie = { default: lottie };
function DamaskCorner({ className: e = ``, draw: t = !1, delay: n = 0 }) {
  let r = t
    ? {
        strokeDasharray: 1400,
        strokeDashoffset: 1400,
        animation: `drawLine 2.2s var(--ease-silk) ${n}s forwards`,
      }
    : void 0;
  return (0, import_jsx_runtime.jsx)(`svg`, {
    className: e,
    viewBox: `0 0 220 220`,
    fill: `none`,
    "aria-hidden": `true`,
    style: { overflow: `visible` },
    children: (0, import_jsx_runtime.jsxs)(`g`, {
      stroke: `var(--gold)`,
      strokeWidth: `1.3`,
      strokeLinecap: `round`,
      style: r,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, { d: `M6 96 C6 44 44 6 96 6` }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M6 78 C6 36 36 6 78 6`,
          opacity: `.55`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M96 6 C118 6 132 16 138 32 C142 44 136 54 126 54 C117 54 112 46 116 39 C119 34 126 34 128 39`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M6 96 C6 118 16 132 32 138 C44 142 54 136 54 126 C54 117 46 112 39 116 C34 119 34 126 39 128`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M40 40 C58 26 82 30 92 46 C80 62 54 62 40 40Z`,
          opacity: `.7`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M30 60 C44 56 58 64 60 78 C46 86 32 78 30 60Z`,
          opacity: `.5`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M60 30 C56 44 64 58 78 60 C86 46 78 32 60 30Z`,
          opacity: `.5`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M18 118 C18 62 62 18 118 18`,
          strokeDasharray: `1 7`,
          opacity: `.8`,
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `46`,
          cy: `46`,
          r: `3.2`,
          fill: `var(--gold)`,
          opacity: `.8`,
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `74`,
          cy: `22`,
          r: `2.2`,
          fill: `var(--gold)`,
          opacity: `.6`,
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `22`,
          cy: `74`,
          r: `2.2`,
          fill: `var(--gold)`,
          opacity: `.6`,
        }),
      ],
    }),
  });
}
function DamaskCrown({ className: e = ``, draw: t = !1, delay: n = 0 }) {
  let r = t
    ? {
        strokeDasharray: 900,
        strokeDashoffset: 900,
        animation: `drawLine 2s var(--ease-silk) ${n}s forwards`,
      }
    : void 0;
  return (0, import_jsx_runtime.jsx)(`svg`, {
    className: e,
    viewBox: `0 0 300 90`,
    fill: `none`,
    "aria-hidden": `true`,
    children: (0, import_jsx_runtime.jsxs)(`g`, {
      stroke: `var(--gold)`,
      strokeWidth: `1.3`,
      strokeLinecap: `round`,
      style: r,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M150 10 C150 26 138 34 122 36 C138 40 150 50 150 66 C150 50 162 40 178 36 C162 34 150 26 150 10Z`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M122 36 C96 30 74 38 56 52`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M178 36 C204 30 226 38 244 52`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M56 52 C44 44 32 46 26 56 C22 64 28 72 36 70 C42 68 44 62 40 58`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M244 52 C256 44 268 46 274 56 C278 64 272 72 264 70 C258 68 256 62 260 58`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M100 44 C110 54 126 56 138 50`,
          opacity: `.55`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M200 44 C190 54 174 56 162 50`,
          opacity: `.55`,
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `150`,
          cy: `36`,
          r: `3`,
          fill: `var(--gold)`,
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `56`,
          cy: `52`,
          r: `2.2`,
          fill: `var(--gold)`,
          opacity: `.7`,
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `244`,
          cy: `52`,
          r: `2.2`,
          fill: `var(--gold)`,
          opacity: `.7`,
        }),
      ],
    }),
  });
}
function Ampersand({ className: e = `` }) {
  return (0, import_jsx_runtime.jsx)(`span`, {
    className: `script gold-text ${e}`,
    "aria-hidden": `true`,
    children: `&`,
  });
}
function Divider({ className: e = `` }) {
  return (0, import_jsx_runtime.jsxs)(`svg`, {
    className: e,
    viewBox: `0 0 240 24`,
    fill: `none`,
    "aria-hidden": `true`,
    children: [
      (0, import_jsx_runtime.jsx)(`path`, {
        d: `M8 12h78`,
        stroke: `var(--gold)`,
        strokeWidth: `1`,
        strokeLinecap: `round`,
        opacity: `.7`,
      }),
      (0, import_jsx_runtime.jsx)(`path`, {
        d: `M154 12h78`,
        stroke: `var(--gold)`,
        strokeWidth: `1`,
        strokeLinecap: `round`,
        opacity: `.7`,
      }),
      (0, import_jsx_runtime.jsx)(`path`, {
        d: `M120 3 C120 9 115 12 108 12 C115 12 120 15 120 21 C120 15 125 12 132 12 C125 12 120 9 120 3Z`,
        fill: `var(--gold)`,
      }),
      (0, import_jsx_runtime.jsx)(`circle`, {
        cx: `96`,
        cy: `12`,
        r: `2`,
        fill: `var(--gold)`,
        opacity: `.8`,
      }),
      (0, import_jsx_runtime.jsx)(`circle`, {
        cx: `144`,
        cy: `12`,
        r: `2`,
        fill: `var(--gold)`,
        opacity: `.8`,
      }),
    ],
  });
}
function FloralCluster({ className: e = ``, flip: t = !1 }) {
  return (0, import_jsx_runtime.jsx)(`svg`, {
    className: e,
    viewBox: `0 0 260 160`,
    fill: `none`,
    "aria-hidden": `true`,
    style: t ? { transform: `scaleX(-1)` } : void 0,
    children: (0, import_jsx_runtime.jsxs)(`g`, {
      opacity: `.92`,
      children: [
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M10 150 C40 120 70 110 96 118 C80 146 44 158 10 150Z`,
          fill: `var(--sage)`,
          opacity: `.5`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M200 156 C214 124 238 108 258 108 C254 138 232 158 200 156Z`,
          fill: `var(--sage)`,
          opacity: `.42`,
        }),
        (0, import_jsx_runtime.jsx)(`path`, {
          d: `M120 158 C118 128 128 104 146 92 C158 116 150 146 120 158Z`,
          fill: `var(--sage)`,
          opacity: `.38`,
        }),
        (0, import_jsx_runtime.jsxs)(`g`, {
          children: [
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `60`,
              cy: `118`,
              r: `26`,
              fill: `var(--royal-light)`,
            }),
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `60`,
              cy: `118`,
              r: `16`,
              fill: `#ff5470`,
            }),
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `60`,
              cy: `118`,
              r: `7`,
              fill: `var(--gold-light)`,
              opacity: `.7`,
            }),
          ],
        }),
        (0, import_jsx_runtime.jsxs)(`g`, {
          children: [
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `212`,
              cy: `128`,
              r: `21`,
              fill: `var(--royal-light)`,
            }),
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `212`,
              cy: `128`,
              r: `12`,
              fill: `#ff5470`,
            }),
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `212`,
              cy: `128`,
              r: `5`,
              fill: `var(--gold-light)`,
              opacity: `.7`,
            }),
          ],
        }),
        (0, import_jsx_runtime.jsxs)(`g`, {
          children: [
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `128`,
              cy: `132`,
              r: `28`,
              fill: `var(--blush)`,
            }),
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `128`,
              cy: `132`,
              r: `18`,
              fill: `#ffd0c4`,
            }),
            (0, import_jsx_runtime.jsx)(`path`, {
              d: `M128 120 C136 122 140 130 136 138 C131 144 121 142 118 135 C116 129 121 121 128 120Z`,
              fill: `var(--blush-deep)`,
              opacity: `.55`,
            }),
          ],
        }),
        (0, import_jsx_runtime.jsxs)(`g`, {
          children: [
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `172`,
              cy: `146`,
              r: `17`,
              fill: `var(--blush)`,
              opacity: `.85`,
            }),
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `172`,
              cy: `146`,
              r: `9`,
              fill: `#ffd0c4`,
            }),
          ],
        }),
        (0, import_jsx_runtime.jsxs)(`g`, {
          children: [
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `26`,
              cy: `140`,
              r: `14`,
              fill: `var(--blush)`,
              opacity: `.7`,
            }),
            (0, import_jsx_runtime.jsx)(`circle`, {
              cx: `26`,
              cy: `140`,
              r: `7`,
              fill: `#ffd0c4`,
            }),
          ],
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `94`,
          cy: `104`,
          r: `5`,
          fill: `var(--blush-deep)`,
          opacity: `.6`,
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `190`,
          cy: `106`,
          r: `4`,
          fill: `var(--gold)`,
          opacity: `.6`,
        }),
        (0, import_jsx_runtime.jsx)(`circle`, {
          cx: `152`,
          cy: `112`,
          r: `3.5`,
          fill: `var(--gold)`,
          opacity: `.5`,
        }),
      ],
    }),
  });
}
function OmMark({ className: e = `` }) {
  return (0, import_jsx_runtime.jsxs)(`span`, {
    className: `om-mark ${e}`,
    children: [
      (0, import_jsx_runtime.jsx)(`span`, { className: `om-ring` }),
      (0, import_jsx_runtime.jsx)(`img`, {
        className: `om-img`,
        src: `/om.png`,
        alt: `Om`,
      }),
      (0, import_jsx_runtime.jsx)(`span`, { className: `om-rays` }),
    ],
  });
}
function FoldScene({ onOpen: e, onTap: t }) {
  let [n, r] = (0, import_react.useState)(!1),
    [i, a] = (0, import_react.useState)(!1),
    [hint, setHint] = (0, import_react.useState)(!1),
    timers = (0, import_react.useRef)([]),
    btnRef = (0, import_react.useRef)(null),
    gone = (0, import_react.useRef)(!1),
    { couple: o } = invite;
  (0, import_react.useEffect)(() => () => timers.current.forEach(clearTimeout), []);
  const go = () => {
    if (gone.current) return;
    gone.current = !0;
    timers.current.forEach(clearTimeout);
    setHint(!1);
    a(!0);
    timers.current = [setTimeout(() => e(), 1700)];
  };
  return (0, import_jsx_runtime.jsxs)(motion.div, {
    className: `fold-scene`,
    onClick: (ev) => {
      if (!n) {
        if (!ev.target.closest(`.fold-btn`)) btnRef.current?.click();
      } else hint && go();
    },
    exit: { opacity: 0 },
    transition: { duration: 0.5 },
    children: [
      (0, import_jsx_runtime.jsx)(`div`, {
        className: `fold-under`,
        children: (0, import_jsx_runtime.jsx)(AnimatePresence, {
          children:
            n &&
            (0, import_jsx_runtime.jsxs)(motion.div, {
              className: `fold-under-inner`,
              initial: { opacity: 0, scale: 0.86, y: 18 },
              animate: i
                ? { opacity: 0, scale: 3.4, y: 0, filter: `blur(12px)` }
                : { opacity: 1, scale: 1, y: 0, filter: `blur(0px)` },
              transition: i
                ? { duration: 1.4, ease: [0.5, 0, 0.75, 0] }
                : { duration: 1.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] },
              children: [
                (0, import_jsx_runtime.jsx)(`span`, { className: `fold-glow` }),
                (0, import_jsx_runtime.jsx)(`p`, {
                  className: `label fold-kicker`,
                  children: `Together with their families`,
                }),
                (0, import_jsx_runtime.jsx)(`h2`, {
                  className: `fold-invited script gold-text`,
                  children: `You are invited`,
                }),
                (0, import_jsx_runtime.jsx)(`div`, { className: `fold-rule` }),
                (0, import_jsx_runtime.jsx)(TapHint, { show: hint }),
              ],
            }),
        }),
      }),
      (0, import_jsx_runtime.jsxs)(motion.div, {
        className: `fold-flap`,
        animate: n
          ? { rotateX: -168, opacity: 0.9 }
          : { rotateX: 0, opacity: 1 },
        transition: { duration: 2.4, ease: [0.5, 0, 0.2, 1] },
        children: [
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `fold-face grain`,
            children: [
              (0, import_jsx_runtime.jsxs)(motion.div, {
                className: `fold-face-stack`,
                animate: { opacity: +!n, y: n ? -18 : 0 },
                transition: { duration: n ? 0.7 : 0.5, ease: `easeOut` },
                children: [
                  (0, import_jsx_runtime.jsx)(Shloka, { className: `fold-shloka` }),
                    (0, import_jsx_runtime.jsx)(OmMark, { className: `fold-om` }),
                  (0, import_jsx_runtime.jsx)(DamaskCrown, {
                    className: `fold-crown`,
                  }),
                ],
              }),
              (0, import_jsx_runtime.jsx)(DamaskCorner, {
                className: `fold-corner tl`,
              }),
              (0, import_jsx_runtime.jsx)(DamaskCorner, {
                className: `fold-corner tr`,
              }),
              (0, import_jsx_runtime.jsx)(`div`, {
                className: `fold-flap-sheen`,
              }),
            ],
          }),
          (0, import_jsx_runtime.jsx)(`div`, { className: `fold-flap-back` }),
        ],
      }),
      (0, import_jsx_runtime.jsxs)(motion.div, {
        className: `fold-base grain`,
        animate: n ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay: n ? 1.1 : 0, ease: `easeIn` },
        children: [
          (0, import_jsx_runtime.jsx)(`button`, {
            ref: btnRef,
            className: `fold-btn`,
            onClick: (i) => {
              if (n) return;
              (r(!0), t?.());
              let o = i.currentTarget.getBoundingClientRect();
              (window.__rokaBurst?.(
                o.left + o.width / 2,
                o.top + o.height / 2,
                { count: 34, speed: 3.4 },
              ),
                setTimeout(() => {
                  window.__rokaBurst?.(
                    window.innerWidth / 2,
                    window.innerHeight / 2,
                    { count: 30, speed: 3, withPetals: !1 },
                  );
                }, 520),
                timers.current.push(
                  setTimeout(() => setHint(!0), 2600),
                  setTimeout(() => go(), 14e3),
                ));
            },
            disabled: n,
            "aria-label": `Open the invitation`,
            children: (0, import_jsx_runtime.jsxs)(motion.span, {
              className: `fold-monogram`,
              animate: n
                ? { scale: 1.16, opacity: 0 }
                : { scale: [1, 1.045, 1] },
              transition: n
                ? { duration: 0.6, ease: `easeOut` }
                : { duration: 4.6, repeat: 1 / 0, ease: `easeInOut` },
              children: [
                (0, import_jsx_runtime.jsx)(AMonogram, { className: `fold-amono` }),
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `fold-mono-ring`,
                }),
                !n &&
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `fold-mono-pulse`,
                  }),
              ],
            }),
          }),
          (0, import_jsx_runtime.jsxs)(motion.h1, {
            className: `fold-names`,
            animate: { opacity: +!n },
            transition: { duration: 0.5 },
            children: [
              (0, import_jsx_runtime.jsx)(`span`, {
                className: `script gold-text`,
                children: o.groom,
              }),
              (0, import_jsx_runtime.jsx)(`span`, {
                className: `script gold-text fold-amp`,
                children: `&`,
              }),
              (0, import_jsx_runtime.jsx)(`span`, {
                className: `script gold-text`,
                children: o.bride,
              }),
            ],
          }),
          (0, import_jsx_runtime.jsx)(motion.p, {
            className: `label fold-cta`,
            animate: { opacity: +!n },
            transition: { duration: 0.4 },
            children: `Tap to open`,
          }),
          (0, import_jsx_runtime.jsx)(DamaskCorner, {
            className: `fold-corner bl`,
          }),
          (0, import_jsx_runtime.jsx)(DamaskCorner, {
            className: `fold-corner br`,
          }),
        ],
      }),
      (0, import_jsx_runtime.jsx)(motion.div, {
        className: `fold-light`,
        animate: { opacity: n ? [0, 1, 0.6] : 0 },
        transition: { duration: 1.6, ease: `easeOut` },
      }),
    ],
  });
}
function Lottie({
  data: e,
  loop: t = !0,
  autoplay: n = !0,
  speed: r = 1,
  className: i = ``,
  style: a,
}) {
  let o = (0, import_react.useRef)(null);
  return (
    (0, import_react.useEffect)(() => {
      let i = o.current;
      if (!i || !e) return;
      let a = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        s = import_lottie.default.loadAnimation({
          container: i,
          renderer: `svg`,
          loop: !a && t,
          autoplay: !a && n,
          animationData: e,
          rendererSettings: { preserveAspectRatio: `xMidYMid meet` },
        });
      return (
        s.setSpeed(r),
        a && s.goToAndStop(Math.floor(s.totalFrames * 0.5), !0),
        () => s.destroy()
      );
    }, [e, t, n, r]),
    (0, import_jsx_runtime.jsx)(`div`, {
      ref: o,
      className: i,
      style: a,
      "aria-hidden": `true`,
    })
  );
}
var GOLD = [0.91, 0.71, 0.24],
  GOLD_LIGHT = [1, 0.91, 0.66],
  shapeStroke = (e = 2, t = GOLD, n = 100) => ({
    ty: `st`,
    c: { a: 0, k: [...t, 1] },
    o: { a: 0, k: n },
    w: { a: 0, k: e },
    lc: 2,
    lj: 2,
    nm: `Stroke`,
  }),
  shapeFill = (e = GOLD, t = 100) => ({
    ty: `fl`,
    c: { a: 0, k: [...e, 1] },
    o: { a: 0, k: t },
    nm: `Fill`,
  });
function mandalaLottie({ size: e = 400, duration: t = 180 } = {}) {
  let n = e / 2,
    r = 16,
    i = (e, t, n, r, i) => ({
      ty: `gr`,
      nm: `ring-${e}`,
      it: [
        ...Array.from({ length: 16 }, (a, o) => {
          let s = (o / 16) * Math.PI * 2 + r,
            c = Math.cos(s) * e,
            l = Math.sin(s) * e;
          return {
            ty: `gr`,
            nm: `petal-${o}`,
            it: [
              {
                ty: `sh`,
                nm: `petal`,
                ks: {
                  a: 0,
                  k: {
                    c: !0,
                    v: [
                      [0, -t],
                      [n, 0],
                      [0, t],
                      [-n, 0],
                    ],
                    i: [
                      [n * 0.6, 0],
                      [0, -t * 0.6],
                      [-n * 0.6, 0],
                      [0, t * 0.6],
                    ],
                    o: [
                      [-n * 0.6, 0],
                      [0, t * 0.6],
                      [n * 0.6, 0],
                      [0, -t * 0.6],
                    ],
                  },
                },
              },
              shapeStroke(i),
              {
                ty: `tr`,
                p: { a: 0, k: [c, l] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: (s * 180) / Math.PI + 90 },
                o: { a: 0, k: 100 },
              },
            ],
          };
        }),
        {
          ty: `tr`,
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
        },
      ],
    });
  return {
    v: `5.7.4`,
    fr: 60,
    ip: 0,
    op: t,
    w: e,
    h: e,
    nm: `Mandala`,
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: `outer`,
        sr: 1,
        ks: {
          o: { a: 0, k: 70 },
          r: {
            a: 1,
            k: [
              {
                t: 0,
                s: [0],
                i: { x: [0.4], y: [1] },
                o: { x: [0.6], y: [0] },
              },
              { t, s: [360] },
            ],
          },
          p: { a: 0, k: [n, n] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
        },
        shapes: [
          i(e * 0.36, e * 0.075, e * 0.028, 0, 1.6),
          {
            ty: `gr`,
            nm: `ring`,
            it: [
              {
                ty: `el`,
                p: { a: 0, k: [0, 0] },
                s: { a: 0, k: [e * 0.58, e * 0.58] },
              },
              shapeStroke(1, GOLD, 45),
              {
                ty: `tr`,
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 },
              },
            ],
          },
        ],
        ao: 0,
        bm: 0,
      },
      {
        ddd: 0,
        ind: 2,
        ty: 4,
        nm: `inner`,
        sr: 1,
        ks: {
          o: { a: 0, k: 90 },
          r: {
            a: 1,
            k: [
              {
                t: 0,
                s: [0],
                i: { x: [0.4], y: [1] },
                o: { x: [0.6], y: [0] },
              },
              { t, s: [-360] },
            ],
          },
          p: { a: 0, k: [n, n] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
        },
        shapes: [
          i(e * 0.21, e * 0.055, e * 0.022, 0.2, 1.4),
          {
            ty: `gr`,
            nm: `core`,
            it: [
              {
                ty: `el`,
                p: { a: 0, k: [0, 0] },
                s: { a: 0, k: [e * 0.1, e * 0.1] },
              },
              shapeFill(GOLD_LIGHT, 55),
              {
                ty: `tr`,
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 },
              },
            ],
          },
        ],
        ao: 0,
        bm: 0,
      },
    ],
  };
}
function sparkleLottie({
  size: e = 300,
  count: t = 14,
  duration: n = 150,
} = {}) {
  let r = (e) => {
    let t = Math.sin(e * 9973.7) * 43758.5453;
    return t - Math.floor(t);
  };
  return {
    v: `5.7.4`,
    fr: 60,
    ip: 0,
    op: n,
    w: e,
    h: e,
    nm: `Sparkles`,
    ddd: 0,
    assets: [],
    layers: Array.from({ length: t }, (t, i) => {
      let a = r(i + 1) * e,
        o = r(i + 51) * e,
        s = 40 + r(i + 101) * 70,
        c = Math.floor(r(i + 151) * n),
        l = 40 + r(i + 201) * 35;
      return {
        ddd: 0,
        ind: i + 1,
        ty: 4,
        nm: `spark-${i}`,
        sr: 1,
        ks: {
          o: {
            a: 1,
            k: [
              { t: c, s: [0] },
              { t: c + l * 0.35, s: [90] },
              { t: c + l, s: [0] },
              { t: c + l + 0.01, s: [0] },
            ],
          },
          r: { a: 0, k: r(i + 251) * 90 },
          p: { a: 0, k: [a, o] },
          a: { a: 0, k: [0, 0] },
          s: {
            a: 1,
            k: [
              { t: c, s: [s * 0.3, s * 0.3] },
              { t: c + l * 0.35, s: [s, s] },
              { t: c + l, s: [s * 0.2, s * 0.2] },
            ],
          },
        },
        shapes: [
          {
            ty: `gr`,
            nm: `star`,
            it: [
              {
                ty: `sh`,
                nm: `fourPoint`,
                ks: {
                  a: 0,
                  k: {
                    c: !0,
                    v: [
                      [0, -10],
                      [10, 0],
                      [0, 10],
                      [-10, 0],
                    ],
                    i: [
                      [6, 0],
                      [0, -6],
                      [-6, 0],
                      [0, 6],
                    ],
                    o: [
                      [-6, 0],
                      [0, 6],
                      [6, 0],
                      [0, -6],
                    ],
                  },
                },
              },
              shapeFill(GOLD_LIGHT, 100),
              {
                ty: `tr`,
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 },
              },
            ],
          },
        ],
        ip: 0,
        op: n,
        ao: 0,
        bm: 0,
      };
    }),
  };
}
function InviteCard() {
  let { couple: e, occasion: t } = invite,
    n = (0, import_react.useMemo)(() => mandalaLottie({ size: 420 }), []),
    r = (0, import_react.useMemo)(
      () => sparkleLottie({ size: 320, count: 12 }),
      [],
    );
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `card-inner grain`,
    children: [
      (0, import_jsx_runtime.jsx)(`div`, { className: `card-sheen` }),
      (0, import_jsx_runtime.jsx)(`div`, { className: `card-gold-edge` }),
      (0, import_jsx_runtime.jsx)(Lottie, {
        data: n,
        className: `card-mandala`,
        speed: 0.35,
      }),
      (0, import_jsx_runtime.jsx)(DamaskCorner, {
        className: `card-corner tl`,
      }),
      (0, import_jsx_runtime.jsx)(DamaskCorner, {
        className: `card-corner tr`,
      }),
      (0, import_jsx_runtime.jsx)(DamaskCorner, {
        className: `card-corner bl`,
      }),
      (0, import_jsx_runtime.jsx)(DamaskCorner, {
        className: `card-corner br`,
      }),
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `card-body`,
        children: [
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `card-names-wrap card-reveal`,
            children: [
              (0, import_jsx_runtime.jsx)(Lottie, {
                data: r,
                className: `card-sparkles`,
                speed: 0.6,
              }),
              (0, import_jsx_runtime.jsxs)(`h1`, {
                className: `card-names`,
                children: [
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `script gold-text`,
                    children: e.groom,
                  }),
                  (0, import_jsx_runtime.jsx)(Ampersand, {
                    className: `card-amp`,
                  }),
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `script gold-text`,
                    children: e.bride,
                  }),
                ],
              }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(`p`, {
            className: `label card-occasion-line card-reveal`,
            children: [`to their `, t.label],
          }),
          (0, import_jsx_runtime.jsx)(`div`, {
            className: `card-floral-rule-wrap card-reveal`,
            children: (0, import_jsx_runtime.jsx)(Lottie, {
              data: weddingfloral_default,
              className: `card-floral-rule`,
              speed: 0.5,
            }),
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `card-photo-frame card-reveal`,
            children: [
              (0, import_jsx_runtime.jsx)(`span`, {
                className: `card-photo-glow`,
              }),
              (0, import_jsx_runtime.jsx)(`img`, {
                src: `/couple.webp`,
                alt: `${e.groom} and ${e.bride}`,
                className: `card-photo`,
              }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `card-hashtag card-reveal`,
            children: [
              (0, import_jsx_runtime.jsx)(`span`, { className: `hash-rule` }),
              (0, import_jsx_runtime.jsx)(`span`, {
                className: `hash-text`,
                children: t.hashtag,
              }),
              (0, import_jsx_runtime.jsx)(`span`, { className: `hash-rule` }),
            ],
          }),
        ],
      }),
    ],
  });
}
function RevealScene({ onComplete: e }) {
  let [t, n] = useAnimate(),
    [r, i] = (0, import_react.useState)(`through`),
    [hint, setHint] = (0, import_react.useState)(!1),
    skip = (0, import_react.useRef)(null),
    { occasion: a } = invite;
  const waitOrTap = (ms) =>
    new Promise((res) => {
      const tt = setTimeout(() => {
        skip.current = null;
        res();
      }, ms);
      skip.current = () => {
        clearTimeout(tt);
        skip.current = null;
        res();
      };
    });
  (0, import_react.useEffect)(() => {
    if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
      i(`read`);
      let t = setTimeout(e, 1600);
      return () => clearTimeout(t);
    }
    let t = !1,
      r = (e) => new Promise((t) => setTimeout(t, e)),
      a = (e, t, n) => window.__rokaBurst?.(e, t, n),
      o = () => window.innerWidth / 2;
    return (
      (async () => {
        (await r(120),
          !t &&
            (i(`read`),
            n(
              `.card-reveal`,
              {
                opacity: [0, 1],
                y: [20, 0],
                filter: [`blur(7px)`, `blur(0px)`],
              },
              {
                duration: 0.85,
                delay: stagger(0.15),
                ease: [0.22, 1, 0.36, 1],
              },
            ),
            await r(2200),
            !t && setHint(!0),
            await waitOrTap(9e3),
            setHint(!1),
            !t &&
              (i(`signature`),
              a(o() - 90, window.innerHeight * 0.5, { count: 30, speed: 4 }),
              await r(160),
              a(o() + 90, window.innerHeight * 0.5, { count: 30, speed: 4 }),
              await r(200),
              a(o(), window.innerHeight * 0.44, { count: 46, speed: 5 }),
              await r(2800),
              !t && e())));
      })(),
      () => {
        t = !0;
      }
    );
  }, [n, e]);
  let o = r === `signature`;
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `reveal-scene`,
    ref: t,
    onClick: () => skip.current?.(),
    children: [
      (0, import_jsx_runtime.jsx)(TapHint, { show: hint, className: `reveal-tap` }),
      (0, import_jsx_runtime.jsx)(motion.div, {
        className: `reveal-card`,
        initial: { scale: 0.34, opacity: 0, y: 70, filter: `blur(10px)` },
        animate: o
          ? { scale: 0.9, opacity: 0, filter: `blur(8px)` }
          : r === `read`
            ? { scale: 1, opacity: 1, y: 0, filter: `blur(0px)` }
            : { scale: 0.34, opacity: 0, y: 70, filter: `blur(10px)` },
        transition: { duration: o ? 0.9 : 1.5, ease: [0.16, 1, 0.3, 1] },
        children: (0, import_jsx_runtime.jsx)(InviteCard, {}),
      }),
      (0, import_jsx_runtime.jsx)(AnimatePresence, {
        children:
          o &&
          (0, import_jsx_runtime.jsxs)(motion.div, {
            className: `hash-takeover`,
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.6 },
            children: [
              (0, import_jsx_runtime.jsx)(motion.span, {
                className: `hash-glow`,
                initial: { scale: 0.4, opacity: 0 },
                animate: { scale: [0.4, 1.3, 1.1], opacity: [0, 0.9, 0.55] },
                transition: { duration: 1.6, ease: `easeOut` },
              }),
              (0, import_jsx_runtime.jsx)(motion.p, {
                className: `hash-kicker label`,
                initial: { opacity: 0, y: 14 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
                children: `Follow our story`,
              }),
              (0, import_jsx_runtime.jsx)(motion.h2, {
                className: `hash-big gold-text`,
                initial: {
                  opacity: 0,
                  scale: 0.72,
                  y: 30,
                  filter: `blur(14px)`,
                },
                animate: { opacity: 1, scale: 1, y: 0, filter: `blur(0px)` },
                transition: {
                  duration: 1.1,
                  delay: 0.18,
                  ease: [0.16, 1, 0.3, 1],
                },
                children: a.hashtag,
              }),
              (0, import_jsx_runtime.jsx)(motion.div, {
                className: `hash-underline`,
                initial: { scaleX: 0 },
                animate: { scaleX: 1 },
                transition: {
                  duration: 1.1,
                  delay: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                },
              }),
            ],
          }),
      }),
    ],
  });
}
var CLEAR_THRESHOLD = 0.45;
function ScratchReveal() {
  let e = (0, import_react.useRef)(null),
    t = (0, import_react.useRef)(null),
    [n, r] = (0, import_react.useState)(!1),
    [i, a] = (0, import_react.useState)(!1),
    o = (0, import_react.useRef)(!1),
    s = (0, import_react.useRef)(null),
    c = (0, import_react.useRef)(0),
    { dateDisplay: l } = invite.event,
    u = (0, import_react.useCallback)((e) => {
      let t = e.getContext(`2d`),
        { width: n, height: r } = e,
        i = Math.min(window.devicePixelRatio || 1, 2);
      (t.setTransform(1, 0, 0, 1, 0, 0),
        (t.globalCompositeOperation = `source-over`));
      let a = t.createLinearGradient(0, 0, n, r);
      (a.addColorStop(0, `#9a6f24`),
        a.addColorStop(0.25, `#c9973f`),
        a.addColorStop(0.45, `#f2d07a`),
        a.addColorStop(0.6, `#e6b563`),
        a.addColorStop(0.85, `#c9973f`),
        a.addColorStop(1, `#9a6f24`),
        (t.fillStyle = a),
        t.fillRect(0, 0, n, r),
        (t.strokeStyle = `rgba(110,75,20,0.32)`),
        (t.lineWidth = 1.2 * i));
      let o = 46 * i;
      for (let e = o / 2; e < r; e += o)
        for (let r = o / 2; r < n; r += o)
          (t.beginPath(),
            t.moveTo(r, e - 12 * i),
            t.quadraticCurveTo(r + 11 * i, e, r, e + 12 * i),
            t.quadraticCurveTo(r - 11 * i, e, r, e - 12 * i),
            t.stroke(),
            t.beginPath(),
            t.arc(r, e, 2 * i, 0, Math.PI * 2),
            t.stroke());
      t.strokeStyle = `rgba(255,255,255,0.14)`;
      for (let e = 0; e < 40; e++) {
        t.lineWidth = (0.5 + Math.random() * 1.6) * i;
        let e = Math.random() * r;
        (t.beginPath(),
          t.moveTo(0, e),
          t.lineTo(n, e + (-18 + Math.random() * 36) * i),
          t.stroke());
      }
      t.globalCompositeOperation = `destination-out`;
    }, []);
  (0, import_react.useEffect)(() => {
    let i = e.current,
      a = t.current;
    if (!i || !a) return;
    if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
      r(!0);
      return;
    }
    let o = Math.min(window.devicePixelRatio || 1, 2),
      s = () => {
        let e = a.getBoundingClientRect();
        ((i.width = e.width * o),
          (i.height = e.height * o),
          (i.style.width = `${e.width}px`),
          (i.style.height = `${e.height}px`),
          u(i));
      };
    s();
    let c = new ResizeObserver(() => {
      n || s();
    });
    return (c.observe(a), () => c.disconnect());
  }, [u, n]);
  let d = () => {
      let t = e.current;
      if (!t) return 0;
      let n = t.getContext(`2d`),
        { width: r, height: i } = t,
        a = 8,
        o = n.getImageData(0, 0, r, i).data,
        s = 0,
        c = 0;
      for (let e = 0; e < i; e += 8)
        for (let t = 0; t < r; t += 8)
          (c++, o[(e * r + t) * 4 + 3] < 40 && s++);
      return c ? s / c : 0;
    },
    f = (t, r) => {
      let i = e.current;
      if (!i || n) return;
      let a = i.getContext(`2d`),
        o = i.getBoundingClientRect(),
        l = Math.min(window.devicePixelRatio || 1, 2),
        u = (t - o.left) * l,
        f = (r - o.top) * l,
        m = 26 * l;
      ((a.globalCompositeOperation = `destination-out`),
        (a.lineCap = `round`),
        (a.lineJoin = `round`),
        (a.lineWidth = m * 2),
        s.current &&
          (a.beginPath(),
          a.moveTo(s.current.x, s.current.y),
          a.lineTo(u, f),
          a.stroke()),
        a.beginPath(),
        a.arc(u, f, m, 0, Math.PI * 2),
        a.fill(),
        (s.current = { x: u, y: f }),
        Math.random() > 0.55 &&
          window.__rokaBurst?.(t, r, { count: 4, speed: 1.6, withPetals: !1 }),
        ++c.current % 9 == 0 && d() > CLEAR_THRESHOLD && p(t, r));
    },
    p = (e, i) => {
      if (n) return;
      r(!0);
      let a = t.current?.getBoundingClientRect(),
        o = e ?? (a ? a.left + a.width / 2 : window.innerWidth / 2),
        s = i ?? (a ? a.top + a.height / 2 : window.innerHeight / 2);
      (window.__rokaBurst?.(o, s, { count: 60, speed: 5 }),
        setTimeout(
          () => window.__rokaBurst?.(o - 70, s, { count: 26, speed: 3.4 }),
          140,
        ),
        setTimeout(
          () => window.__rokaBurst?.(o + 70, s, { count: 26, speed: 3.4 }),
          260,
        ));
    },
    m = (e) => {
      ((o.current = !0), a(!0), (s.current = null));
      let t = e.touches?.[0] ?? e;
      f(t.clientX, t.clientY);
    },
    g = (e) => {
      if (!o.current) return;
      e.cancelable && e.preventDefault();
      let t = e.touches?.[0] ?? e;
      f(t.clientX, t.clientY);
    },
    _ = () => {
      ((o.current = !1), (s.current = null));
    };
  return (0, import_jsx_runtime.jsxs)(`div`, {
    className: `scratch-block`,
    children: [
      (0, import_jsx_runtime.jsx)(`p`, {
        className: `label`,
        children: `Save the date`,
      }),
      (0, import_jsx_runtime.jsx)(Divider, { className: `sec-divider` }),
      (0, import_jsx_runtime.jsxs)(`div`, {
        className: `scratch-wrap`,
        ref: t,
        children: [
          (0, import_jsx_runtime.jsx)(`div`, {
            className: `scratch-content`,
            children: (0, import_jsx_runtime.jsx)(AnimatePresence, {
              children:
                n &&
                (0, import_jsx_runtime.jsxs)(motion.div, {
                  className: `date-reveal`,
                  initial: { scale: 0.82, opacity: 0 },
                  animate: { scale: 1, opacity: 1 },
                  transition: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] },
                  children: [
                    (0, import_jsx_runtime.jsx)(motion.span, {
                      className: `date-day label`,
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.15 },
                      children: l.day,
                    }),
                    (0, import_jsx_runtime.jsxs)(`div`, {
                      className: `date-row`,
                      children: [
                        (0, import_jsx_runtime.jsx)(motion.span, {
                          className: `date-num gold-text`,
                          initial: { opacity: 0, y: 24, rotateX: -60 },
                          animate: { opacity: 1, y: 0, rotateX: 0 },
                          transition: {
                            delay: 0.22,
                            duration: 0.7,
                            ease: [0.34, 1.56, 0.64, 1],
                          },
                          children: l.date,
                        }),
                        (0, import_jsx_runtime.jsxs)(motion.span, {
                          className: `date-mo`,
                          initial: { opacity: 0, x: 18 },
                          animate: { opacity: 1, x: 0 },
                          transition: { delay: 0.34, duration: 0.6 },
                          children: [
                            (0, import_jsx_runtime.jsx)(`em`, {
                              children: l.month,
                            }),
                            (0, import_jsx_runtime.jsx)(`b`, {
                              children: l.year,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, import_jsx_runtime.jsx)(motion.span, {
                      className: `date-time`,
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: { delay: 0.45 },
                      children: l.time,
                    }),
                  ],
                }),
            }),
          }),
          (0, import_jsx_runtime.jsx)(motion.canvas, {
            ref: e,
            className: `scratch-canvas`,
            animate: n
              ? { opacity: 0, scale: 1.06, filter: `blur(6px)` }
              : { opacity: 1 },
            transition: { duration: 0.65, ease: `easeOut` },
            style: { pointerEvents: n ? `none` : `auto` },
            onMouseDown: m,
            onMouseMove: g,
            onMouseUp: _,
            onMouseLeave: _,
            onTouchStart: m,
            onTouchMove: g,
            onTouchEnd: _,
          }),
          (0, import_jsx_runtime.jsx)(AnimatePresence, {
            children:
              !i &&
              !n &&
              (0, import_jsx_runtime.jsxs)(motion.div, {
                className: `scratch-hint`,
                exit: { opacity: 0 },
                children: [
                  (0, import_jsx_runtime.jsx)(motion.span, {
                    animate: { x: [-14, 14, -14] },
                    transition: {
                      duration: 2.4,
                      repeat: 1 / 0,
                      ease: `easeInOut`,
                    },
                    children: `✦`,
                  }),
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `scratch-hint-text`,
                    children: `Scratch to reveal`,
                  }),
                ],
              }),
          }),
        ],
      }),
      !n &&
        (0, import_jsx_runtime.jsx)(`button`, {
          className: `reveal-btn`,
          onClick: () => p(),
          children: `or tap to reveal`,
        }),
    ],
  });
}
var UNITS = [
  [`days`, `Days`],
  [`hours`, `Hours`],
  [`minutes`, `Minutes`],
  [`seconds`, `Seconds`],
];
function diff(e) {
  let t = Math.max(0, e - Date.now());
  return {
    days: Math.floor(t / 864e5),
    hours: Math.floor(t / 36e5) % 24,
    minutes: Math.floor(t / 6e4) % 60,
    seconds: Math.floor(t / 1e3) % 60,
    done: t === 0,
  };
}
function Countdown() {
  let e = new Date(invite.event.dateISO).getTime(),
    [t, n] = (0, import_react.useState)(() => diff(e));
  return (
    (0, import_react.useEffect)(() => {
      let t = setInterval(() => n(diff(e)), 1e3);
      return () => clearInterval(t);
    }, [e]),
    t.done
      ? (0, import_jsx_runtime.jsx)(`div`, {
          className: `countdown`,
          children: (0, import_jsx_runtime.jsx)(`p`, {
            className: `script gold-text countdown-done`,
            children: `The day is here`,
          }),
        })
      : (0, import_jsx_runtime.jsx)(`div`, {
          className: `countdown`,
          children: UNITS.map(([e, n], r) =>
            (0, import_jsx_runtime.jsxs)(
              motion.div,
              {
                className: `cd-cell`,
                initial: { opacity: 0, y: 18 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, margin: `-60px` },
                transition: { delay: r * 0.08, duration: 0.6 },
                children: [
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `cd-num gold-text`,
                    children: String(t[e]).padStart(2, `0`),
                  }),
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `label cd-label`,
                    children: n,
                  }),
                ],
              },
              e,
            ),
          ),
        })
  );
}
var DURATION_HOURS = 4;
function eventTimes() {
  let e = new Date(invite.event.dateISO);
  return { start: e, end: new Date(e.getTime() + DURATION_HOURS * 36e5) };
}
var fmtLocal = (e) =>
    [
      e.getFullYear(),
      String(e.getMonth() + 1).padStart(2, `0`),
      String(e.getDate()).padStart(2, `0`),
      `T`,
      String(e.getHours()).padStart(2, `0`),
      String(e.getMinutes()).padStart(2, `0`),
      `00`,
    ].join(``),
  fmtUTC = (e) => e.toISOString().replace(/[-:]/g, ``).split(`.`)[0] + `Z`;
function eventTitle() {
  let { occasion: e, couple: t } = invite;
  return `${e.label} — ${t.groom} & ${t.bride}`;
}
function eventLocation() {
  let { venue: e } = invite;
  return `${e.name}, ${e.line1}, ${e.line2}`;
}
function icsBody() {
  let { start: e, end: t } = eventTimes();
  return [
    `BEGIN:VCALENDAR`,
    `VERSION:2.0`,
    `PRODID:-//Roka Invite//EN`,
    `CALSCALE:GREGORIAN`,
    `METHOD:PUBLISH`,
    `BEGIN:VTIMEZONE`,
    `TZID:Asia/Kolkata`,
    `BEGIN:STANDARD`,
    `DTSTART:19700101T000000`,
    `TZOFFSETFROM:+0530`,
    `TZOFFSETTO:+0530`,
    `TZNAME:IST`,
    `END:STANDARD`,
    `END:VTIMEZONE`,
    `BEGIN:VEVENT`,
    `UID:roka-${fmtLocal(e)}@aashirvadit-amol`,
    `DTSTAMP:${fmtUTC(new Date())}`,
    `DTSTART;TZID=Asia/Kolkata:${fmtLocal(e)}`,
    `DTEND;TZID=Asia/Kolkata:${fmtLocal(t)}`,
    `SUMMARY:${eventTitle()}`,
    `LOCATION:${eventLocation().replace(/,/g, `\\,`)}`,
    `DESCRIPTION:We would love to have you with us.`,
    `BEGIN:VALARM`,
    `TRIGGER:-P1D`,
    `ACTION:DISPLAY`,
    `DESCRIPTION:Roka tomorrow`,
    `END:VALARM`,
    `END:VEVENT`,
    `END:VCALENDAR`,
  ].join(`\r
`);
}
var isIOS = () =>
    typeof navigator < `u` &&
    (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === `MacIntel` && navigator.maxTouchPoints > 1)),
  isAndroid = () =>
    typeof navigator < `u` && /Android/.test(navigator.userAgent);
function addToAppleCalendar() {
  let e = icsBody();
  if (isIOS()) {
    window.location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(e)}`;
    return;
  }
  try {
    let t = new Blob([e], { type: `text/calendar;charset=utf-8` }),
      n = URL.createObjectURL(t),
      r = document.createElement(`a`);
    ((r.href = n),
      (r.download = `aashirvadit-amol-roka.ics`),
      document.body.appendChild(r),
      r.click(),
      document.body.removeChild(r),
      setTimeout(() => URL.revokeObjectURL(n), 1e3));
  } catch {
    window.location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(e)}`;
  }
}
function addToGoogleCalendar() {
  let e = googleCalUrl();
  if (isAndroid()) {
    let t = `intent://${e.replace(/^https:\/\//, ``)}#Intent;scheme=https;package=com.google.android.calendar;S.browser_fallback_url=${encodeURIComponent(e)};end`;
    window.location.href = t;
    return;
  }
  window.open(e, `_blank`, `noopener`);
}
function googleCalUrl() {
  let { start: e, end: t } = eventTimes();
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: `TEMPLATE`, text: eventTitle(), dates: `${fmtLocal(e)}/${fmtLocal(t)}`, location: eventLocation(), details: `We would love to have you with us.`, ctz: `Asia/Kolkata` })}`;
}
function Venue() {
  let { venue: e } = invite,
    [t, n] = (0, import_react.useState)(!1),
    r = e.mapsUrl
      ? e.mapsUrl
      : e.lat
      ? `https://www.google.com/maps/search/?api=1&query=${e.lat}%2C${e.lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mapsQuery)}`;
  return (0, import_jsx_runtime.jsxs)(`section`, {
    className: `section venue-sec`,
    children: [
      (0, import_jsx_runtime.jsx)(`p`, {
        className: `label`,
        children: `Where it happens`,
      }),
      (0, import_jsx_runtime.jsx)(`h2`, {
        className: `sec-title script gold-text`,
        children: `The Venue`,
      }),
      (0, import_jsx_runtime.jsx)(Divider, { className: `sec-divider` }),
      (0, import_jsx_runtime.jsxs)(motion.div, {
        className: `venue-card grain`,
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0, margin: `-70px` },
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
        children: [
          (0, import_jsx_runtime.jsxs)(motion.div, {
            className: `pin`,
            initial: { y: -60, opacity: 0 },
            whileInView: { y: 0, opacity: 1 },
            viewport: { once: !0 },
            transition: {
              duration: 0.8,
              ease: [0.34, 1.56, 0.64, 1],
              delay: 0.2,
            },
            children: [
              (0, import_jsx_runtime.jsxs)(`svg`, {
                viewBox: `0 0 32 42`,
                "aria-hidden": `true`,
                children: [
                  (0, import_jsx_runtime.jsx)(`path`, {
                    d: `M16 1c8 0 14 6 14 14 0 10-14 26-14 26S2 25 2 15C2 7 8 1 16 1Z`,
                    fill: `var(--gold)`,
                  }),
                  (0, import_jsx_runtime.jsx)(`circle`, {
                    cx: `16`,
                    cy: `15`,
                    r: `5.5`,
                    fill: `var(--ivory)`,
                  }),
                ],
              }),
              (0, import_jsx_runtime.jsx)(`span`, { className: `pin-ripple` }),
            ],
          }),
          (0, import_jsx_runtime.jsx)(`h3`, {
            className: `venue-name`,
            children: e.name,
          }),
          (0, import_jsx_runtime.jsxs)(`p`, {
            className: `venue-addr`,
            children: [e.line1, (0, import_jsx_runtime.jsx)(`br`, {}), e.line2],
          }),
          (0, import_jsx_runtime.jsxs)(`div`, {
            className: `venue-actions`,
            children: [
              (0, import_jsx_runtime.jsx)(`a`, {
                className: `btn-gold`,
                href: r,
                target: `_blank`,
                rel: `noreferrer`,
                children: `Get Directions`,
              }),
              (0, import_jsx_runtime.jsx)(`button`, {
                className: `btn-ghost`,
                type: `button`,
                onClick: () => n((e) => !e),
                "aria-expanded": t,
                children: `Add to Calendar`,
              }),
            ],
          }),
          (0, import_jsx_runtime.jsx)(AnimatePresence, {
            children:
              t &&
              (0, import_jsx_runtime.jsxs)(motion.div, {
                className: `cal-choice`,
                initial: { opacity: 0, y: -8 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -8 },
                transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                children: [
                  (0, import_jsx_runtime.jsx)(`button`, {
                    className: `cal-opt`,
                    type: `button`,
                    onClick: () => {
                      (addToGoogleCalendar(), n(!1));
                    },
                    children: `Google Calendar`,
                  }),
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `cal-sep`,
                    "aria-hidden": `true`,
                  }),
                  (0, import_jsx_runtime.jsx)(`button`, {
                    className: `cal-opt`,
                    type: `button`,
                    onClick: () => {
                      (addToAppleCalendar(), n(!1));
                    },
                    children: `Apple Calendar`,
                  }),
                ],
              }),
          }),
        ],
      }),
    ],
  });
}
function buildMessage({ name: e, count: t, attending: n }) {
  let { couple: r, occasion: i, event: a, venue: o } = invite,
    s = `${a.dateDisplay.day}, ${a.dateDisplay.date} ${a.dateDisplay.month} ${a.dateDisplay.year}`,
    c = Number(t) || 1;
  return n === `yes`
    ? [
        `Hi! This is ${e.trim()}.`,
        ``,
        `We would love to join ${r.groom} & ${r.bride} for their ${i.label} 🌸`,
        ``,
        `Attending: Yes`,
        `Number of guests: ${c}`,
        ``,
        `${s} · ${o.name}, ${o.line1}`,
        ``,
        `Sending all our love and blessings ✨`,
      ].join(`
`)
    : [
        `Hi! This is ${e.trim()}.`,
        ``,
        `Thank you so much for inviting us to ${r.groom} & ${r.bride}'s ${i.label}.`,
        ``,
        `Attending: Regretfully unable to make it`,
        ``,
        `Sending our love and blessings to the couple ✨`,
      ].join(`
`);
}
function whatsappUrl(e) {
  let t = encodeURIComponent(buildMessage(e));
  return `https://wa.me/${invite.rsvp.whatsapp}?text=${t}`;
}
function Rsvp() {
  let [e, t] = (0, import_react.useState)(``),
    [n, r] = (0, import_react.useState)(1),
    [i, a] = (0, import_react.useState)(`yes`),
    [o, s] = (0, import_react.useState)(!1);
  return (0, import_jsx_runtime.jsxs)(`section`, {
    className: `section rsvp-sec`,
    children: [
      (0, import_jsx_runtime.jsx)(`p`, {
        className: `label`,
        children: `Will we see you there?`,
      }),
      (0, import_jsx_runtime.jsx)(`h2`, {
        className: `sec-title script gold-text`,
        children: `RSVP`,
      }),
      (0, import_jsx_runtime.jsx)(Divider, { className: `sec-divider` }),
      (0, import_jsx_runtime.jsxs)(motion.div, {
        className: `rsvp-card grain`,
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0, margin: `-70px` },
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
        children: [
          (0, import_jsx_runtime.jsx)(AnimatePresence, {
            mode: `wait`,
            children: o
              ? (0, import_jsx_runtime.jsxs)(
                  motion.div,
                  {
                    className: `rsvp-done`,
                    children: [
                      (0, import_jsx_runtime.jsx)(motion.div, {
                        className: `stamp`,
                        initial: { scale: 2.4, opacity: 0, rotate: -22 },
                        animate: { scale: 1, opacity: 1, rotate: -9 },
                        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                        children: (0, import_jsx_runtime.jsx)(`span`, {
                          className: `script`,
                          children: i === `yes` ? `Confirmed` : `Noted`,
                        }),
                      }),
                      (0, import_jsx_runtime.jsx)(motion.a, {
                        className: `btn-gold rsvp-reopen`,
                        href: whatsappUrl({ name: e, count: n, attending: i }),
                        target: `_blank`,
                        rel: `noreferrer`,
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        transition: { delay: 0.6 },
                        children: `Open WhatsApp`,
                      }),
                      (0, import_jsx_runtime.jsx)(motion.p, {
                        initial: { opacity: 0, y: 10 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.45 },
                        className: `rsvp-msg`,
                        children:
                          i === `yes`
                            ? `Thank you, ${e.split(` `)[0]}! Send the WhatsApp message to confirm your RSVP.`
                            : `Thank you, ${e.split(` `)[0]}. Send the WhatsApp message to let us know. You'll be missed.`,
                      }),
                    ],
                  },
                  `done`,
                )
              : (0, import_jsx_runtime.jsxs)(
                  motion.form,
                  {
                    className: `rsvp-form`,
                    onSubmit: (t) => {
                      if ((t.preventDefault(), !e.trim())) return;
                      let r = t.currentTarget.getBoundingClientRect();
                      (window.__rokaBurst?.(
                        r.left + r.width / 2,
                        r.top + r.height / 2,
                        { count: 44, speed: 4 },
                      ),
                        window.open(
                          whatsappUrl({ name: e, count: n, attending: i }),
                          `_blank`,
                          `noopener`,
                        ),
                        s(!0));
                    },
                    exit: { opacity: 0 },
                    children: [
                      (0, import_jsx_runtime.jsxs)(`label`, {
                        className: `field`,
                        children: [
                          (0, import_jsx_runtime.jsx)(`span`, {
                            className: `label`,
                            children: `Your name`,
                          }),
                          (0, import_jsx_runtime.jsx)(`input`, {
                            value: e,
                            onChange: (e) => t(e.target.value),
                            placeholder: `Enter your name`,
                            required: !0,
                          }),
                        ],
                      }),
                      (0, import_jsx_runtime.jsxs)(`div`, {
                        className: `field-row`,
                        children: [
                          (0, import_jsx_runtime.jsxs)(`label`, {
                            className: `field`,
                            children: [
                              (0, import_jsx_runtime.jsx)(`span`, {
                                className: `label`,
                                children: `Guests`,
                              }),
                              (0, import_jsx_runtime.jsx)(`input`, {
                                type: `number`,
                                min: `1`,
                                max: `10`,
                                value: n,
                                onChange: (e) => r(e.target.value),
                              }),
                            ],
                          }),
                          (0, import_jsx_runtime.jsxs)(`label`, {
                            className: `field`,
                            children: [
                              (0, import_jsx_runtime.jsx)(`span`, {
                                className: `label`,
                                children: `Attending`,
                              }),
                              (0, import_jsx_runtime.jsxs)(`select`, {
                                value: i,
                                onChange: (e) => a(e.target.value),
                                children: [
                                  (0, import_jsx_runtime.jsx)(`option`, {
                                    value: `yes`,
                                    children: `Joyfully accept`,
                                  }),
                                  (0, import_jsx_runtime.jsx)(`option`, {
                                    value: `no`,
                                    children: `Regretfully decline`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, import_jsx_runtime.jsx)(`button`, {
                        className: `btn-gold rsvp-submit`,
                        type: `submit`,
                        children: `Send Blessings`,
                      }),
                    ],
                  },
                  `form`,
                ),
          }),
          (0, import_jsx_runtime.jsx)(RsvpContacts, {}),
        ],
      }),
    ],
  });
}
function InvitePage() {
  let e = (0, import_react.useRef)(null),
    { scrollYProgress: t } = useScroll({
      target: e,
      offset: [`start start`, `end start`],
    }),
    n = useTransform(t, [0, 1], [0, 30]),
    r = useTransform(t, [0, 1], [0, 0]),
    i = useTransform(t, [0, 1], [0, 60]),
    a = useTransform(t, [0, 0.8], [1, 0]),
    { couple: o, occasion: s } = invite;
  return (0, import_jsx_runtime.jsxs)(motion.main, {
    className: `invite-page`,
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 1 },
    children: [
      (0, import_jsx_runtime.jsxs)(`section`, {
        className: `hero grain`,
        ref: e,
        children: [
          (0, import_jsx_runtime.jsxs)(motion.div, {
            className: `hero-inner`,
            style: { opacity: a },
            children: [
              (0, import_jsx_runtime.jsx)(DamaskCrown, {
                className: `hero-crown`,
              }),
              (0, import_jsx_runtime.jsx)(DamaskCorner, {
                className: `hero-corner tl`,
              }),
              (0, import_jsx_runtime.jsx)(DamaskCorner, {
                className: `hero-corner tr`,
              }),
              (0, import_jsx_runtime.jsx)(Shloka, { className: `hero-shloka` }),
              (0, import_jsx_runtime.jsxs)(`p`, {
                className: `hero-blessings`,
                children: [`With the blessings of `, (0, import_jsx_runtime.jsx)(`b`, { children: invite.blessingsOf })],
              }),
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `hero-families`,
                children: invite.familiesLine,
              }),
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `hero-request`,
                children: `request the pleasure of your company at the`,
              }),
              (0, import_jsx_runtime.jsx)(`h2`, {
                className: `hero-occasion`,
                children: (0, import_jsx_runtime.jsx)(`span`, {
                  className: `gold-text`,
                  children: s.label,
                }),
              }),
              (0, import_jsx_runtime.jsx)(`p`, {
                className: `hero-of`,
                children: `of`,
              }),
              (0, import_jsx_runtime.jsxs)(`h1`, {
                className: `hero-names`,
                children: [
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `script gold-text`,
                    children: o.groom,
                  }),
                  (0, import_jsx_runtime.jsx)(Ampersand, {
                    className: `hero-amp`,
                  }),
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `script gold-text`,
                    children: o.bride,
                  }),
                ],
              }),
              
              (0, import_jsx_runtime.jsx)(motion.div, {
                className: `hero-art`,
                style: { y: n },
                children: (0, import_jsx_runtime.jsxs)(motion.div, {
                  style: { y: r },
                  className: `hero-photo-wrap`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`span`, {
                      className: `hero-photo-halo`,
                    }),
                    (0, import_jsx_runtime.jsx)(`img`, {
                      src: `/couple.webp`,
                      alt: `${o.groom} and ${o.bride}`,
                      className: `hero-photo`,
                    }),
                    
                  ],
                }),
              }),
              (0, import_jsx_runtime.jsxs)(`div`, {
                className: `hero-hashtag-wrap`,
                children: [
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `hash-rule`,
                  }),
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `hash-text gold-text`,
                    children: s.hashtag,
                  }),
                  (0, import_jsx_runtime.jsx)(`span`, {
                    className: `hash-rule`,
                  }),
                ],
              }),
              (0, import_jsx_runtime.jsxs)(motion.div, {
                className: `hero-florals`,
                style: { y: i },
                children: [
                  (0, import_jsx_runtime.jsx)(FloralCluster, {
                    className: `floral left`,
                  }),
                  (0, import_jsx_runtime.jsx)(FloralCluster, {
                    className: `floral right`,
                    flip: !0,
                  }),
                ],
              }),
            ],
          }),
          (0, import_jsx_runtime.jsxs)(motion.div, {
            className: `scroll-cue`,
            animate: { y: [0, 10, 0] },
            transition: { duration: 2.2, repeat: 1 / 0, ease: `easeInOut` },
            children: [
              (0, import_jsx_runtime.jsx)(`span`, {
                className: `label`,
                children: `Scroll`,
              }),
              (0, import_jsx_runtime.jsx)(`span`, { className: `kalire` }),
            ],
          }),
        ],
      }),
      (0, import_jsx_runtime.jsx)(`section`, {
        className: `section blessing-sec`,
        children: (0, import_jsx_runtime.jsxs)(motion.div, {
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: `-80px` },
          transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          children: [
            (0, import_jsx_runtime.jsx)(Divider, { className: `sec-divider` }),
            (0, import_jsx_runtime.jsxs)(`div`, {
              className: `blessing-pair`,
              children: [
                (0, import_jsx_runtime.jsxs)(`div`, {
                  className: `blessing-person`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`h3`, {
                      className: `script gold-text`,
                      children: o.groomFull,
                    }),
                    (0, import_jsx_runtime.jsx)(`p`, {
                      className: `label`,
                      children: o.groomParents,
                    }),
                    o.groomSiblings && (0, import_jsx_runtime.jsx)(`p`, {
                      className: `label blessing-siblings`,
                      children: o.groomSiblings,
                    }),
                  ],
                }),
                (0, import_jsx_runtime.jsx)(`span`, {
                  className: `blessing-amp script gold-text`,
                  children: `&`,
                }),
                (0, import_jsx_runtime.jsxs)(`div`, {
                  className: `blessing-person`,
                  children: [
                    (0, import_jsx_runtime.jsx)(`h3`, {
                      className: `script gold-text`,
                      children: o.brideFull,
                    }),
                    (0, import_jsx_runtime.jsx)(`p`, {
                      className: `label`,
                      children: o.brideParents,
                    }),
                    o.brideSiblings && (0, import_jsx_runtime.jsx)(`p`, {
                      className: `label blessing-siblings`,
                      children: o.brideSiblings,
                    }),
                  ],
                }),
              ],
            }),
            (0, import_jsx_runtime.jsx)(Divider, { className: `sec-divider` }),
          ],
        }),
      }),
      (0, import_jsx_runtime.jsxs)(`section`, {
        className: `section scratch-sec`,
        children: [
          (0, import_jsx_runtime.jsx)(Lottie, {
            data: weddingfloral_default,
            className: `sec-floral-band`,
            speed: 0.45,
          }),
          (0, import_jsx_runtime.jsx)(ScratchReveal, {}),
          (0, import_jsx_runtime.jsx)(DaysToGo, {}),
        ],
      }),
      (0, import_jsx_runtime.jsx)(Venue, {}),
      invite.rsvp.enabled && (0, import_jsx_runtime.jsx)(Rsvp, {}),
      (0, import_jsx_runtime.jsx)(`footer`, {
        className: `closing grain`,
        children: (0, import_jsx_runtime.jsxs)(motion.div, {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: `-60px` },
          transition: { duration: 0.9 },
          children: [
            (0, import_jsx_runtime.jsx)(Divider, { className: `sec-divider` }),
            (0, import_jsx_runtime.jsx)(`p`, {
              className: `closing-line`,
              children: invite.closing.line1,
            }),
            (0, import_jsx_runtime.jsx)(`p`, {
              className: `script gold-text closing-families`,
              children: invite.closing.line2,
            }),
            (0, import_jsx_runtime.jsx)(`p`, {
              className: `closing-note`,
              children: invite.closing.note,
            }),
            (0, import_jsx_runtime.jsx)(Lottie, {
              data: weddingfloral_default,
              className: `closing-floral-band`,
              speed: 0.45,
            }),
          ],
        }),
      }),
      (0, import_jsx_runtime.jsx)(Credit, {}),
    ],
  });
}
var PETAL_COLORS = [`#ff5470`, `#ffd0c4`, `#e8b53c`, `#ffe9a8`, `#c1123d`],
  SPARK_COLORS = [`#ffe9a8`, `#e8b53c`, `#fffbe8`, `#ff8fa3`];
function ParticleLayer({ petals: e = !0, onReady: t }) {
  let n = (0, import_react.useRef)(null),
    r = (0, import_react.useRef)({
      petals: [],
      sparks: [],
      raf: 0,
      w: 0,
      h: 0,
      dpr: 1,
    });
  return (
    (0, import_react.useEffect)(() => {
      let i = n.current;
      if (!i) return;
      let a = i.getContext(`2d`),
        o = r.current,
        s = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        c = () => {
          ((o.dpr = Math.min(window.devicePixelRatio || 1, 2)),
            (o.w = window.innerWidth),
            (o.h = window.innerHeight),
            (i.width = o.w * o.dpr),
            (i.height = o.h * o.dpr),
            (i.style.width = `${o.w}px`),
            (i.style.height = `${o.h}px`),
            a.setTransform(o.dpr, 0, 0, o.dpr, 0, 0));
        };
      (c(), window.addEventListener(`resize`, c));
      let l = (e) => ({
        x: Math.random() * o.w,
        y: e ?? -20 - Math.random() * o.h,
        r: 4 + Math.random() * 7,
        vy: 0.25 + Math.random() * 0.7,
        vx: -0.3 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        vr: (-0.5 + Math.random()) * 0.012,
        color: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
        alpha: 0.35 + Math.random() * 0.45,
        squish: 0.4 + Math.random() * 0.4,
      });
      if (e && !s) {
        let e = o.w < 640 ? 18 : 34;
        o.petals = Array.from({ length: e }, () => l());
      }
      let u = (e, t, n = {}) => {
        if (s) return;
        let r = n.count ?? 26;
        for (let i = 0; i < r; i++) {
          let r = Math.random() * Math.PI * 2,
            i = (n.speed ?? 3) * (0.4 + Math.random());
          o.sparks.push({
            x: e,
            y: t,
            vx: Math.cos(r) * i,
            vy: Math.sin(r) * i - 1,
            life: 1,
            decay: 0.012 + Math.random() * 0.02,
            size: 1 + Math.random() * 2.6,
            color: (n.colors ?? SPARK_COLORS)[
              (Math.random() * (n.colors ?? SPARK_COLORS).length) | 0
            ],
          });
        }
        if (n.withPetals !== !1)
          for (let n = 0; n < 6; n++) {
            let n = l(t);
            ((n.x = e + (-20 + Math.random() * 40)),
              (n.vy = -1 - Math.random() * 1.5),
              (n.vx = -1.5 + Math.random() * 3),
              o.petals.push(n));
          }
      };
      (t?.(u), (window.__rokaBurst = u));
      let d = () => {
        a.clearRect(0, 0, o.w, o.h);
        for (let t = o.petals.length - 1; t >= 0; t--) {
          let n = o.petals[t];
          if (
            ((n.x += n.vx + Math.sin((n.y + n.rot * 40) * 0.01) * 0.4),
            (n.y += n.vy),
            (n.vy += 0.004),
            (n.rot += n.vr),
            n.y > o.h + 30)
          ) {
            e && o.petals.length <= (o.w < 640 ? 20 : 36)
              ? Object.assign(n, l(-20))
              : o.petals.splice(t, 1);
            continue;
          }
          (a.save(),
            a.translate(n.x, n.y),
            a.rotate(n.rot),
            (a.globalAlpha = n.alpha),
            (a.fillStyle = n.color),
            a.beginPath(),
            a.ellipse(0, 0, n.r, n.r * n.squish, 0, 0, Math.PI * 2),
            a.fill(),
            a.restore());
        }
        for (let e = o.sparks.length - 1; e >= 0; e--) {
          let t = o.sparks[e];
          if (
            ((t.x += t.vx),
            (t.y += t.vy),
            (t.vy += 0.08),
            (t.vx *= 0.985),
            (t.life -= t.decay),
            t.life <= 0)
          ) {
            o.sparks.splice(e, 1);
            continue;
          }
          (a.save(),
            (a.globalAlpha = Math.max(t.life, 0)),
            (a.fillStyle = t.color),
            (a.shadowBlur = 10),
            (a.shadowColor = t.color));
          let n = t.size * (0.5 + t.life);
          (a.translate(t.x, t.y),
            a.beginPath(),
            a.moveTo(0, -n * 2.2),
            a.quadraticCurveTo(0, 0, n * 2.2, 0),
            a.quadraticCurveTo(0, 0, 0, n * 2.2),
            a.quadraticCurveTo(0, 0, -n * 2.2, 0),
            a.quadraticCurveTo(0, 0, 0, -n * 2.2),
            a.fill(),
            a.restore());
        }
        o.raf = requestAnimationFrame(d);
      };
      o.raf = requestAnimationFrame(d);
      let f = () => {
        document.hidden
          ? cancelAnimationFrame(o.raf)
          : (o.raf = requestAnimationFrame(d));
      };
      return (
        document.addEventListener(`visibilitychange`, f),
        () => {
          (cancelAnimationFrame(o.raf),
            window.removeEventListener(`resize`, c),
            document.removeEventListener(`visibilitychange`, f),
            delete window.__rokaBurst);
        }
      );
    }, [e, t]),
    (0, import_jsx_runtime.jsx)(`canvas`, {
      ref: n,
      className: `particle-layer`,
      "aria-hidden": `true`,
      style: { position: `fixed`, inset: 0, pointerEvents: `none`, zIndex: 60 },
    })
  );
}
var SONGS = {
  "/sweetheart": `/song-sweetheart.mp3`,
  "/rangi-saari": `/song-rangi-saari.mp3`,
  "/jab-tenu-takiya-main": `/song-jab-tenu-takiya-main.mp3`,
};
function songForPath() {
  const p = location.pathname.replace(/\/+$/, ``).toLowerCase();
  return SONGS[p] || `/music.mp3`;
}
var SCENE = { FOLD: `fold`, REVEAL: `reveal`, INVITE: `invite` },
  HOLD = new URLSearchParams(location.search).has(`hold`);
function App() {
  let [e, t] = (0, import_react.useState)(SCENE.FOLD),
    [n, r] = (0, import_react.useState)(!0),
    i = (0, import_react.useRef)(null),
    a = (0, import_react.useRef)(null);
  ((0, import_react.useEffect)(
    () => (
      document.body.classList.toggle(`locked`, e !== SCENE.INVITE),
      () => document.body.classList.remove(`locked`)
    ),
    [e],
  ),
    (0, import_react.useEffect)(() => {
      let e = (e) => {
        if (e.target.closest(`input, select, textarea, .scratch-canvas`))
          return;
        let t = e.touches?.[0] ?? e;
        i.current?.(t.clientX, t.clientY, { count: 14, speed: 2.6 });
      };
      return (
        window.addEventListener(`pointerdown`, e),
        () => window.removeEventListener(`pointerdown`, e)
      );
    }, []));
  let o = (0, import_react.useCallback)((e) => {
      i.current = e;
    }, []),
    s = () => {
      let e = 0.32,
        t = e / 40,
        n = setInterval(() => {
          let t = a.current;
          if (!t || t.volume >= 0.312) {
            (t && (t.volume = e), clearInterval(n));
            return;
          }
          t.volume += 0.008;
        }, 45);
    },
    c = () => {
      let e = a.current;
      return e
        ? e.paused
          ? ((e.volume = 0),
            e
              .play()
              .then(() => (r(!1), s(), !0))
              .catch(() => (r(!0), !1)))
          : (e.volume === 0 && s(), r(!1), Promise.resolve(!0))
        : Promise.resolve(!1);
    };
  return (
    (0, import_react.useEffect)(() => {
      c();
    }, []),
    (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
      children: [
        (0, import_jsx_runtime.jsx)(ParticleLayer, {
          petals: e !== SCENE.FOLD,
          onReady: o,
        }),
        (0, import_jsx_runtime.jsx)(CursorTrail, {
          active: e === SCENE.INVITE,
        }),
        (0, import_jsx_runtime.jsxs)(AnimatePresence, {
          mode: `wait`,
          children: [
            e === SCENE.FOLD &&
              (0, import_jsx_runtime.jsx)(
                FoldScene,
                { onTap: c, onOpen: () => t(SCENE.REVEAL) },
                `fold`,
              ),
            e === SCENE.REVEAL &&
              (0, import_jsx_runtime.jsx)(
                RevealScene,
                {
                  onComplete: () => {
                    HOLD || t(SCENE.INVITE);
                  },
                },
                `reveal`,
              ),
            e === SCENE.INVITE &&
              (0, import_jsx_runtime.jsx)(InvitePage, {}, `invite`),
          ],
        }),
        e !== SCENE.FOLD &&
          (0, import_jsx_runtime.jsx)(motion.button, {
            className: `audio-toggle`,
            onClick: () => {
              let e = a.current;
              e &&
                (n
                  ? ((e.volume = 0.32), e.play().catch(() => {}), r(!1))
                  : (e.pause(), r(!0)));
            },
            initial: { opacity: 0, scale: 0.8 },
            animate: { opacity: 1, scale: 1 },
            transition: { delay: 0.8 },
            "aria-label": n ? `Play music` : `Pause music`,
            children: (0, import_jsx_runtime.jsxs)(`span`, {
              className: `eq ${n ? `off` : ``}`,
              children: [
                (0, import_jsx_runtime.jsx)(`i`, {}),
                (0, import_jsx_runtime.jsx)(`i`, {}),
                (0, import_jsx_runtime.jsx)(`i`, {}),
              ],
            }),
          }),
        (0, import_jsx_runtime.jsx)(`audio`, {
          ref: a,
          autoPlay: !0,
          loop: !0,
          preload: `auto`,
          src: songForPath(),
        }),
      ],
    })
  );
}
function CursorTrail({ active: e }) {
  let t = (0, import_react.useRef)(null);
  return (
    (0, import_react.useEffect)(() => {
      if (
        !e ||
        window.matchMedia(`(pointer: coarse)`).matches ||
        window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
      )
        return;
      let n = t.current,
        r = 0,
        i = 0,
        a = 0,
        o = 0,
        s = 0,
        c = (e) => {
          ((o = e.clientX), (s = e.clientY));
        },
        l = () => {
          ((i += (o - i) * 0.18),
            (a += (s - a) * 0.18),
            n && (n.style.transform = `translate3d(${i}px, ${a}px, 0)`),
            (r = requestAnimationFrame(l)));
        };
      return (
        window.addEventListener(`pointermove`, c),
        (r = requestAnimationFrame(l)),
        () => {
          (window.removeEventListener(`pointermove`, c),
            cancelAnimationFrame(r));
        }
      );
    }, [e]),
    e
      ? (0, import_jsx_runtime.jsx)(`div`, {
          className: `cursor-trail`,
          ref: t,
          "aria-hidden": `true`,
        })
      : null
  );
}
(0, import_client.createRoot)(document.getElementById(`root`)).render(
  (0, import_jsx_runtime.jsx)(import_react.StrictMode, {
    children: (0, import_jsx_runtime.jsx)(App, {}),
  }),
);
