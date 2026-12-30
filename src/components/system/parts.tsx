"use client";

import { useState } from "react";
import { DRINKS, PENS } from "@/lib/engine";
import { HoodHandle } from "../hood-handle";
import { Window } from "../window";

// The same pieces, in the same places, as the hero's right arm (see PIECES in desk.tsx)
function ArmPart() {
  const [up, setUp] = useState(false);
  const pin = (x: number, y: number) => <image href="/hero/desk/pin.webp" x={x - 21} y={y - 21} width="42" height="42" />;
  return (
    <button type="button" aria-pressed={up} aria-label="Lift my forearm" className="part-arm" onClick={() => setUp(!up)}>
      <svg viewBox="20 440 810 490" aria-hidden="true">
        <image href="/hero/desk/r-upper.webp" x="29" y="476" width="239" height="407" />
        <g className="part-forearm"><image href="/hero/desk/r-fore-pencil.webp" x="136" y="711" width="681" height="211" /></g>
        {pin(118, 585)}
        {pin(200, 815)}
      </svg>
    </button>
  );
}

// Only the cross turns; the head, its highlight and its shadow stay put. The cross is lit
// too, so it's there four times, each drawn for one resting angle. As it turns, the light
// fades from one to the next, so its walls always catch the light from the same side.
const QUARTERS = [0, 1, 2, 3];
function ScrewPart() {
  const [turns, setTurns] = useState(0);
  return (
    <button type="button" aria-label="Turn the screw" className="part-screw" onClick={() => setTurns(turns + 1)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/hero/desk/screw-base.webp" alt="" width={100} height={100} />
      <span className="part-screw-cross" style={{ transform: `rotate(${turns * 90}deg)` }}>
        {QUARTERS.map((q) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={q} src="/hero/desk/screw-cross.webp" alt="" style={{ transform: `rotate(${q * -90}deg)`, opacity: turns % 4 === q ? 1 : 0 }} />
        ))}
      </span>
    </button>
  );
}

function HandlePart() {
  const [open, setOpen] = useState(false);
  return <HoodHandle open={open} onClick={() => setOpen(!open)} />;
}

// The espresso is part of the photo, so it's the photo's own cup and saucer, full (see desk.tsx)
function EspressoPart() {
  return (
    <svg viewBox="850 830 173 170" width="97" className="translate-y-20" aria-hidden="true">
      <image href="/hero/desk/saucer.webp" x="850" y="830" width="173" height="170" />
      <image href="/hero/desk/cup.webp" x="899" y="853" width="111" height="94" />
      <clipPath id="part-cup-inside"><ellipse cx="943.5" cy="888" rx="37.5" ry="27" /></clipPath>
      <ellipse cx="944.5" cy="890.5" rx="36" ry="25.9" clipPath="url(#part-cup-inside)" className="desk-coffee" />
    </svg>
  );
}

const PARTS: { name: string; does: string; used: string; part: React.ReactNode }[] = [
  { name: "Handle", does: "A flap left ajar, so you’ll lift it.", used: "Hero", part: <HandlePart /> },
  { name: "Arm", does: "My photo, jointed like a paper puppet. Click it.", used: "Hero", part: <ArmPart /> },
  { name: "Screw", does: "Holds each joint together. Give it a turn.", used: "Hero", part: <ScrewPart /> },
  {
    name: "Paper", does: "Real sketches. I draw one, then shove it aside.", used: "Hero",
    part: (
      // eslint-disable-next-line @next/next/no-img-element
      <span className="part-paper"><img src="/hero/desk/strap.webp" alt="" width={120} /></span>
    ),
  },
  {
    name: "Ink", does: "Four pens. Each is a color, a nib and a feel.", used: "Hero, under the hood",
    part: (
      <svg viewBox="0 0 130 100" width="170" aria-hidden="true">
        {PENS.map(({ id }, i) => <path key={id} data-pen={id} className="ink-line" d={`M8 ${16 + i * 23}q14 -18 28 0t28 0t28 0t28 0`} />)}
      </svg>
    ),
  },
  {
    name: "Cups", does: "The espresso is from the photo. The mug and the glass are 3D models, set to its camera angle.", used: "Hero",
    part: (
      <span className="flex items-end">
        <EspressoPart />
        {DRINKS.filter((d) => d.id !== "espresso").map(({ id }) => <span key={id} data-drink={id} className="part-cup"><span className="desk-vessel" /></span>)}
      </span>
    ),
  },
  {
    name: "Engine", does: "Its gears turn with my arms. This one’s a picture; the live one’s under the hood.", used: "Hero, under the hood",
    // eslint-disable-next-line @next/next/no-img-element
    part: <img src="/hood/bay.webp" alt="" className="max-h-160 w-auto rounded-sm" />,
  },
  { name: "Window", does: "A hole cut in the page.", used: "Everywhere", part: <Window className="h-[90px] w-[150px]" /> },
  { name: "Raised", does: "A sheet lying on top.", used: "Everywhere", part: <span className="raised block h-[90px] w-[150px]" /> },
];

interface PartsProps {
  show?: number;
}

// The hero, taken apart. These are the live components, not pictures of them.
export function Parts({ show }: PartsProps) {
  return (
    <ol className="grid gap-20 sm:grid-cols-2 lg:grid-cols-3">
      {PARTS.slice(0, show).map(({ name, does, used, part }, i) => (
        <li key={name} className="border-t border-text-primary pt-10">
          <p className="flex justify-between text-small text-text-muted"><span>Part {String(i + 1).padStart(2, "0")}</span><span>{used}</span></p>
          <div className="flex h-[180px] items-center justify-center">{part}</div>
          <p className="text-body font-bold text-text-primary">{name}</p>
          <p className="text-small text-text-muted">{does}</p>
        </li>
      ))}
    </ol>
  );
}
