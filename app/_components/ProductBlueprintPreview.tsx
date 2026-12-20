import React from "react";
import Image from "next/image";
import type { Product } from "@/lib/catalog";

interface ProductBlueprintPreviewProps {
  meshType: Product["meshType"];
  primaryHex: string;
  accentHex?: string;
  image?: string;
  alt: string;
}

export default function ProductBlueprintPreview({
  meshType,
  primaryHex,
  accentHex = "#a1a1aa",
  image,
  alt,
}: ProductBlueprintPreviewProps) {
  if (image) {
    return (
      <div className="relative h-40 w-full overflow-hidden flex items-center justify-center">
        <Image
          src={image}
          alt={alt}
          width={480}
          height={320}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    );
  }

  return (
    <div className="relative h-40 w-full flex items-center justify-center select-none">
      {/* Blueprint Grid Backdrop */}
      <div
        className="absolute inset-2 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Ambient Accent Halo */}
      <div
        className="absolute w-28 h-28 rounded-full blur-2xl opacity-30 group-hover:opacity-55 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: accentHex }}
      />

      {/* Technical Isometric CAD Vector per Mesh Type */}
      <svg
        viewBox="0 0 180 120"
        className="relative z-10 w-44 h-32 group-hover:scale-105 transition-transform duration-500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={alt}
      >
        <path
          d="M10 16V10H16M170 16V10H164M10 104V110H16M170 104V110H164"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />

        {meshType === "engine" && (
          <g>
            <rect x="44" y="42" width="76" height="44" fill={primaryHex} stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
            <rect x="48" y="28" width="68" height="14" fill={accentHex} fillOpacity="0.35" stroke={accentHex} strokeWidth="1.3" />
            {[54, 65, 76, 87, 98, 109].map((x) => (
              <line key={x} x1={x} y1="28" x2={x} y2="66" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
            ))}
            <circle cx="132" cy="56" r="16" fill={primaryHex} stroke={accentHex} strokeWidth="1.5" />
            <circle cx="132" cy="56" r="7" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
            <line x1="36" y1="92" x2="144" y2="92" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
          </g>
        )}

        {meshType === "chassis" && (
          <g>
            <rect x="48" y="20" width="84" height="80" fill={primaryHex} stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" />
            <rect x="55" y="27" width="42" height="42" stroke={accentHex} strokeWidth="1.2" fill={accentHex} fillOpacity="0.18" />
            <rect x="103" y="27" width="22" height="66" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <circle cx="76" cy="48" r="13" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <rect x="55" y="74" width="42" height="19" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
          </g>
        )}

        {meshType === "tactical" && (
          <g>
            <polygon
              points="28,50 144,50 152,62 124,66 96,66 86,88 70,88 76,66 44,68 28,80"
              fill={primaryHex}
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.3"
            />
            <line x1="38" y1="45" x2="138" y2="45" stroke={accentHex} strokeWidth="2.2" strokeDasharray="5 3" />
            <rect x="98" y="55" width="14" height="5" stroke={accentHex} strokeWidth="1" />
            <rect x="118" y="55" width="14" height="5" stroke={accentHex} strokeWidth="1" />
          </g>
        )}

        {meshType === "visor" && (
          <g>
            <polygon
              points="90,18 126,36 120,78 90,102 60,78 54,36"
              fill={primaryHex}
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.3"
            />
            <polygon
              points="62,48 90,56 118,48 114,57 90,65 66,57"
              fill={accentHex}
              fillOpacity="0.7"
              stroke={accentHex}
              strokeWidth="1.2"
            />
            <line x1="90" y1="68" x2="90" y2="96" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
            <line x1="76" y1="78" x2="104" y2="78" stroke={accentHex} strokeWidth="1" />
          </g>
        )}

        {meshType === "intake" && (
          <g>
            <rect x="34" y="34" width="112" height="52" rx="4" fill={primaryHex} stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" />
            <circle cx="66" cy="60" r="17" stroke={accentHex} strokeWidth="1.6" fill="rgba(0,0,0,0.5)" />
            <circle cx="66" cy="60" r="11" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <circle cx="114" cy="60" r="17" stroke={accentHex} strokeWidth="1.6" fill="rgba(0,0,0,0.5)" />
            <circle cx="114" cy="60" r="11" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          </g>
        )}

        {meshType === "grille" && (
          <g>
            <rect x="52" y="22" width="76" height="76" rx="4" fill={primaryHex} stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" />
            <circle cx="90" cy="60" r="30" stroke={accentHex} strokeWidth="1.5" />
            <circle cx="90" cy="60" r="10" fill={accentHex} fillOpacity="0.3" stroke={accentHex} strokeWidth="1.2" />
            <line x1="90" y1="30" x2="90" y2="90" stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" />
            <line x1="60" y1="60" x2="120" y2="60" stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" />
            <line x1="69" y1="39" x2="111" y2="81" stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" />
            <line x1="111" y1="39" x2="69" y2="81" stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" />
          </g>
        )}

        {meshType === "monolith" && (
          <g>
            <rect x="74" y="24" width="32" height="68" fill={primaryHex} stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" />
            <rect x="64" y="92" width="52" height="8" fill={primaryHex} stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
            <rect x="68" y="18" width="44" height="6" fill={accentHex} fillOpacity="0.5" stroke={accentHex} strokeWidth="1.2" />
            {[38, 50, 62, 74].map((y) => (
              <line key={y} x1="72" y1={y} x2="108" y2={y} stroke={accentHex} strokeWidth="1.4" />
            ))}
          </g>
        )}

        {meshType === "planter" && (
          <g>
            <polygon
              points="60,28 120,28 112,88 68,88"
              fill={primaryHex}
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.3"
            />
            <rect x="66" y="88" width="48" height="10" fill={accentHex} fillOpacity="0.35" stroke={accentHex} strokeWidth="1.2" />
            {[72, 81, 90, 99, 108].map((x) => (
              <line key={x} x1={x} y1="28" x2={x} y2="88" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            ))}
          </g>
        )}

        {meshType === "bust" && (
          <g>
            <circle cx="90" cy="36" r="16" fill={primaryHex} stroke="rgba(255,255,255,0.55)" strokeWidth="1.3" />
            <polygon
              points="60,64 78,52 102,52 120,64 112,88 68,88"
              fill={primaryHex}
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.3"
            />
            <ellipse cx="90" cy="52" rx="22" ry="5" stroke={accentHex} strokeWidth="1.4" />
            <rect x="64" y="88" width="52" height="12" fill={accentHex} fillOpacity="0.3" stroke={accentHex} strokeWidth="1.2" />
          </g>
        )}
      </svg>
    </div>
  );
}
