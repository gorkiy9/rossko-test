/** Знак: буква V в скруглённом квадрате акцентного цвета. Тот же рисунок — в public/favicon.svg */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="r-logo__mark">
      <rect width="32" height="32" rx="9" fill="var(--color-accent)" />
      <path
        d="M10 9l6 14 6-14"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Logo() {
  return (
    <>
      <LogoMark />
      <span className="r-logo__word">vitrina</span>
    </>
  )
}
