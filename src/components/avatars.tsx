import React from "react";

type AvatarProps = { size?: number; className?: string };

function Eyes({ y = 72 }: { y?: number }) {
  return (
    <>
      <circle cx="50" cy={y} r="9" fill="#FFFDF8" />
      <circle cx="70" cy={y} r="9" fill="#FFFDF8" />
      <circle cx="51" cy={y + 1} r="4.5" fill="#22222A" />
      <circle cx="71" cy={y + 1} r="4.5" fill="#22222A" />
    </>
  );
}

function Frame({ id, size, bg, className, children }: { id: string; size: number; bg: string; className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id}>
          <circle cx="60" cy="60" r="60" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="120" height="120" fill={bg} />
        {children}
      </g>
    </svg>
  );
}

export function AccessibilityAvatar({ size = 84, className }: AvatarProps) {
  return (
    <Frame id="av-a11y" size={size} className={className} bg="#DCE5D3">
      <rect x="32" y="44" width="56" height="70" rx="24" fill="#4B6487" />
      <rect x="20" y="100" width="80" height="24" rx="8" fill="#E7C96B" />
      <path d="M32 68 C32 34 88 34 88 68" fill="none" stroke="#22222A" strokeWidth="5" strokeLinecap="round" />
      <rect x="26" y="60" width="12" height="20" rx="5" fill="#B0533C" />
      <rect x="82" y="60" width="12" height="20" rx="5" fill="#B0533C" />
      <Eyes />
    </Frame>
  );
}

export function ProductAvatar({ size = 84, className }: AvatarProps) {
  return (
    <Frame id="av-product" size={size} className={className} bg="#E7DFEC">
      <rect x="32" y="44" width="56" height="70" rx="24" fill="#75608F" />
      <rect x="20" y="100" width="80" height="24" rx="8" fill="#F5F1E8" />
      <rect x="20" y="106" width="80" height="4" fill="#B0533C" />
      <ellipse cx="62" cy="47" rx="31" ry="10" fill="#B0533C" />
      <circle cx="62" cy="36" r="3.5" fill="#B0533C" />
      <Eyes />
      <circle cx="50" cy="72" r="12" fill="none" stroke="#22222A" strokeWidth="2.5" />
      <circle cx="70" cy="72" r="12" fill="none" stroke="#22222A" strokeWidth="2.5" />
    </Frame>
  );
}

export function AgentAvatar({
  size = 84,
  className,
  id = "av-agent",
  bg = "#F3E8C8",
  body = "#6F8A5B",
  collar = "#4B6487",
  bulb = "#E7C96B",
  cheeks = true,
}: AvatarProps & { id?: string; bg?: string; body?: string; collar?: string; bulb?: string; cheeks?: boolean }) {
  return (
    <Frame id={id} size={size} className={className} bg={bg}>
      <line x1="60" y1="46" x2="60" y2="28" stroke="#22222A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="24" r="6.5" fill={bulb} stroke="#22222A" strokeWidth="2.5" />
      <rect x="32" y="44" width="56" height="70" rx="24" fill={body} />
      <rect x="20" y="100" width="80" height="24" rx="8" fill={collar} />
      <Eyes />
      {cheeks && (
        <>
          <circle cx="41" cy="86" r="4" fill="#E9A48F" />
          <circle cx="79" cy="86" r="4" fill="#E9A48F" />
        </>
      )}
    </Frame>
  );
}

export function EngineeringAvatar({ size = 84, className }: AvatarProps) {
  return (
    <Frame id="av-eng" size={size} className={className} bg="#F0DDD4">
      <rect x="32" y="44" width="56" height="70" rx="24" fill="#B0533C" />
      <rect x="20" y="100" width="80" height="24" rx="8" fill="#6F8A5B" />
      <rect x="30" y="32" width="60" height="28" rx="14" fill="#4B6487" />
      <rect x="28" y="52" width="64" height="11" rx="5.5" fill="#E3DCCD" />
      <text x="60" y="60.5" textAnchor="middle" fontFamily="monospace" fontSize="9" fontWeight="700" fill="#22222A">
        {"</>"}
      </text>
      <circle cx="60" cy="31" r="6" fill="#E7C96B" />
      <Eyes y={76} />
    </Frame>
  );
}
