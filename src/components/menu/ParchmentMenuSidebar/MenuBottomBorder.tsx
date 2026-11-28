export function MenuBottomBorder() {
  return (
    <div className="parchment-bottom-filigree" aria-hidden="true">
      <svg
        className="parchment-bottom-filigree__svg"
        viewBox="0 0 280 28"
        fill="none"
        focusable="false"
      >
        <line x1="8" y1="3" x2="272" y2="3" stroke="#C88C30" strokeWidth="0.7" opacity="0.55" />
        <line x1="8" y1="25" x2="272" y2="25" stroke="#C88C30" strokeWidth="0.7" opacity="0.55" />

        {/* Repeating traditional lattice scrollwork & center royal finial diamond */}
        <path
          d="M12 14 L26 6 L40 14 L26 22 Z M40 14 L54 6 L68 14 L54 22 Z M68 14 L82 6 L96 14 L82 22 Z M96 14 L110 6 L124 14 L110 22 Z M156 14 L170 6 L184 14 L170 22 Z M184 14 L198 6 L212 14 L198 22 Z M212 14 L226 6 L240 14 L226 22 Z M240 14 L254 6 L268 14 L254 22 Z"
          stroke="#C88C30"
          strokeWidth="0.85"
          opacity="0.5"
        />
        <path
          d="M124 14 Q132 7 140 5 Q148 7 156 14 Q148 21 140 23 Q132 21 124 14 Z"
          stroke="#B77924"
          strokeWidth="1"
          fill="rgba(234, 181, 107, 0.16)"
        />
        <circle cx="140" cy="14" r="2.2" fill="#C88C30" opacity="0.65" />
      </svg>
    </div>
  )
}

