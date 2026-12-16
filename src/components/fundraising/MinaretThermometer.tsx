"use client";
import { useId } from "react";
import Image from "next/image";
import {
  cad,
  progress,
  reached,
  type Campaign,
} from "../../lib/fundraising/model";
import styles from "./MinaretThermometer.module.css";

// Coordinates in the original 887 × 1774 poster. Keep the printed dates,
// medallions and rods intact. Only the amount line is variable in each badge.
const badges = [
  { x: 520, y: 1143, center: 351, printed: "$300,000", baseline: 1153 },
  { x: 530, y: 849, center: 358, printed: "$600,000", baseline: 854 },
  { x: 528, y: 462, center: 358, printed: "$1,000,000", baseline: 478 },
];
const divisions = [558, 650, 735, 817, 899, 984, 1067, 1155, 1243, 1332];
const top = 449,
  bottom = 1434;

export default function MinaretThermometer({
  campaign: c,
}: {
  campaign: Campaign;
}) {
  const id = useId();
  const total = cad(c.raisedAmount).slice(1);
  const fraction = progress(c.raisedAmount, c.goalAmount);
  return (
    <figure
      className="relative mx-auto w-full max-w-[560px]"
      style={{ containerType: "inline-size" }}
    >
      <Image
        src="/masjid_campaign.jpg"
        alt="WMCC Phase 1. Invest in the first ever Masjid in Waterdown. Total property purchase $2.5 million. Donate at www.wmcc.ca/donate or e-transfer masjid@wmcc.ca."
        width={887}
        height={1774}
        unoptimized
        priority
        className="w-full"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 887 1774"
        className="absolute inset-0 w-full"
      >
        <defs>
          <linearGradient id={id + "red"}>
            <stop stopColor="#880d13" />
            <stop offset=".28" stopColor="#ed3931" />
            <stop offset=".7" stopColor="#d91d20" />
            <stop offset="1" stopColor="#890c10" />
          </linearGradient>
          <clipPath id={id + "tube"}>
            <rect x="122" y={top} width="107" height={bottom - top} rx="53.5" />
          </clipPath>
          <mask
            id={id + "ticks"}
            maskUnits="userSpaceOnUse"
            x="122"
            y={top}
            width="107"
            height={bottom - top}
          >
            <rect width="887" height="1774" fill="white" />
            {divisions.map((y) => (
              <rect
                key={y}
                x="122"
                y={y - 3}
                width="107"
                height="6"
                fill="black"
              />
            ))}
          </mask>
        </defs>
        <g clipPath={`url(#${id}tube)`} mask={`url(#${id}ticks)`}>
          <rect
            className={styles.fill}
            style={{ transform: `scaleY(${fraction})` }}
            x="122"
            y={top}
            width="107"
            height={bottom - top}
            fill={`url(#${id}red)`}
          />
        </g>
        {c.milestones.map((m, i) => {
          const b = badges[i];
          const y = bottom - progress(m.amount, c.goalAmount) * (bottom - top);
          const done = reached(c.raisedAmount, m.amount);
          return (
            <g key={m.id}>
              <path
                d={`M229 ${y} H240 L${b.center - 96} ${b.y}`}
                fill="none"
                stroke="#c28a18"
                strokeWidth="4"
              />
              <circle
                cx="229"
                cy={y}
                r="6"
                fill={done ? "#066340" : "#fff5ce"}
                stroke="#d3981b"
                strokeWidth="3"
              />
              {done && (
                <g transform={`translate(${b.center + 26} ${b.y - 27})`}>
                  <circle
                    r="16"
                    fill="#096345"
                    stroke="#ffda65"
                    strokeWidth="4"
                  />
                  <path
                    d="M-8 0l6 6 11-13"
                    fill="none"
                    stroke="white"
                    strokeWidth="4"
                  />
                </g>
              )}
              {m.label !== b.printed && (
                <>
                  <rect
                    x={b.x - 114}
                    y={b.baseline - 33}
                    width="228"
                    height="40"
                    fill="#ffedce"
                  />
                  <text
                    x={b.x}
                    y={b.baseline}
                    textAnchor="middle"
                    fontFamily="Outfit, Arial, sans-serif"
                    fontWeight="800"
                    fontSize={Math.min(41, 350 / m.label.length)}
                    textLength={Math.min(211, m.label.length * 22)}
                    lengthAdjust="spacingAndGlyphs"
                  >
                    {m.label}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
      <span
        aria-hidden="true"
        className="absolute text-center font-bold leading-none text-[#052d1e]"
        style={{
          left: "47%",
          width: "38%",
          bottom: "24.5%",
          fontSize: Math.min(5.25, 59 / total.length) + "cqw",
        }}
      >
        {total}
      </span>
      <figcaption className="sr-only">
        {c.title}. {cad(c.raisedAmount)} raised of {cad(c.goalAmount)}.
        {c.milestones.map((m) => (
          <span key={m.id}>
            {" "}
            {m.label}{" "}
            {reached(c.raisedAmount, m.amount) ? "reached" : "pending"}.
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
