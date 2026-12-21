import type { CSSProperties } from "react";

/** A rectangle whose edges bow and overshoot slightly, like a pen drawing. */
function penBox(x: number, y: number, width: number, height: number) {
  const right = x + width;
  const bottom = y + height;
  const midX = x + width / 2;
  const midY = y + height / 2;

  return [
    `M${x - 3} ${y + 1} Q${midX} ${y - 3} ${right + 2} ${y + 1}`,
    `M${right} ${y - 3} Q${right + 3} ${midY} ${right - 1} ${bottom + 3}`,
    `M${right + 3} ${bottom} Q${midX} ${bottom + 3} ${x - 2} ${bottom - 1}`,
    `M${x} ${bottom + 3} Q${x - 3} ${midY} ${x + 1} ${y - 3}`,
  ].join(" ");
}

interface LabelProps {
  x: number;
  y: number;
  title: string;
  detail: string;
}

function Label({ x, y, title, detail }: LabelProps) {
  return (
    <>
      <text x={x} y={y} textAnchor="middle" className="sketch-title">
        {title}
      </text>
      <text x={x} y={y + 21} textAnchor="middle" className="sketch-quiet">
        {detail}
      </text>
    </>
  );
}

interface ArrowProps {
  /** Position in the loop, starting at 0. The dot visits arrows in this order. */
  step: number;
  line: string;
  head: string;
}

function Arrow({ step, line, head }: ArrowProps) {
  return (
    <>
      <path d={`${line} ${head}`} />
      <g className="sketch-dot" style={{ "--step": step } as CSSProperties}>
        <path d={line} pathLength={1} className="sketch-dot-glow" />
        <path d={line} pathLength={1} />
      </g>
    </>
  );
}

export function WhatIDoSketch() {
  return (
    <figure className="sketch">
      <svg
        viewBox="0 0 360 590"
        role="img"
        aria-labelledby="sketch-title sketch-description"
      >
        <title id="sketch-title">What I do</title>
        <desc id="sketch-description">
          A loop of six steps. Design it: the architecture. Build it: web and
          mobile apps. Ship it: cloud infrastructure on AWS. Monitor it: know when it
          breaks. Secure it: the focus of my Master’s. Write it down: here, on
          DevLog. Then repeat.
        </desc>

        {/* Design: one part connected to two others */}
        <path d={penBox(73, 26, 34, 21)} />
        <path d={penBox(46, 69, 34, 21)} />
        <path d={penBox(100, 69, 34, 21)} />
        <path d="M90 50 L90 58 M63 66 Q62 58 70 58 L110 58 Q118 58 117 66" />
        <Label x={90} y={122} title="design it" detail="the architecture" />

        <Arrow step={0} line="M150 60 Q180 53 208 60" head="M198 51 L208 60 L197 68" />

        {/* Build: a browser window */}
        <path d={penBox(226, 26, 88, 64)} />
        <path d="M226 44 Q270 41 314 44 M236 35 h1 M245 35 h1 M254 35 h1" />
        <path d="M258 58 L248 67 L258 76 M282 58 L292 67 L282 76 M274 55 L266 79" />
        <Label x={270} y={122} title="build it" detail="web and mobile apps" />

        <Arrow step={1} line="M272 160 Q278 186 271 210" head="M261 201 L271 210 L280 200" />

        {/* Ship: a cloud with a hand-drawn AWS mark */}
        <path d="M238 300 Q217 298 220 280 Q223 265 241 267 Q246 240 270 241 Q293 242 298 264 Q321 263 321 282 Q320 301 301 300 Q270 303 236 299" />
        <text x="270" y="277" textAnchor="middle" className="sketch-title">
          aws
        </text>
        <path d="M250 284 Q270 296 289 284 M281 282 L290 283 L287 291" />
        <Label x={270} y={336} title="ship it" detail="cloud infrastructure" />

        <Arrow step={2} line="M272 374 Q278 398 271 420" head="M261 411 L271 420 L280 410" />

        {/* Monitor: a screen with a live graph */}
        <path d={penBox(228, 440, 84, 58)} />
        <path d="M238 472 L252 472 L260 454 L270 487 L279 464 L285 472 L302 472" />
        <path d="M270 501 L270 512 M252 513 Q270 510 288 513" />
        <Label x={270} y={544} title="monitor it" detail="know when it breaks" />

        <Arrow step={3} line="M214 480 Q180 487 148 480" head="M159 471 L148 480 L158 489" />

        {/* Secure: a padlock */}
        <path d={penBox(60, 464, 60, 48)} />
        <path d="M71 462 Q67 430 90 430 Q114 430 109 462" />
        <path d="M90 480 Q96 480 95 486 Q90 491 86 486 Q85 480 91 480 M90 489 L91 500" />
        <Label x={90} y={544} title="secure it" detail="my Master’s focus" />

        <Arrow step={4} line="M88 420 Q82 398 89 374" head="M80 384 L89 374 L99 383" />

        {/* Write: a notebook page with one highlighted line */}
        <rect x="75" y="254" width="42" height="13" className="sketch-highlight" />
        <path d={penBox(56, 222, 68, 82)} />
        <path d="M69 222 Q67 262 69 304 M78 243 Q95 241 114 243 M78 261 Q96 259 112 261 M78 278 Q94 276 115 278 M78 292 Q88 291 98 292" />
        <Label x={90} y={336} title="write it down" detail="here, on DevLog" />

        <Arrow step={5} line="M88 210 Q82 186 89 160" head="M80 170 L89 160 L99 169" />

        <text x="172" y="258" textAnchor="middle">
          then
        </text>
        <text x="172" y="280" textAnchor="middle">
          repeat
        </text>
      </svg>
    </figure>
  );
}
