export function OrnamentalDivider() {
  return (
    <div className="parchment-ornamental-divider" aria-hidden="true">
      <svg
        className="parchment-ornamental-divider__svg"
        viewBox="0 0 260 30"
        fill="none"
        focusable="false"
      >
        {/* Left horizontal line & arrowhead + swirl */}
        <path
          className="parchment-divider-stroke"
          pathLength={100}
          d="M 103 15 L 14 15"
          stroke="#F59E0B"
          strokeWidth={1.85}
          strokeLinecap="round"
        />
        <path
          className="parchment-divider-stroke"
          pathLength={100}
          d="M 20 11.2 L 13 15 L 20 18.8"
          stroke="#F59E0B"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="parchment-divider-stroke"
          pathLength={100}
          d="M 114 15.5 C 107 15.5, 102 10, 96 10.5 C 91.5 11, 90.5 15.5, 94.5 16.5 C 97.5 17, 98.5 14, 96.5 13"
          stroke="#F59E0B"
          strokeWidth={1.7}
          strokeLinecap="round"
        />

        {/* Center 5-petal maroon lotus floral motif */}
        <path
          className="parchment-divider-floral"
          pathLength={100}
          d="M 130 22 C 127 16, 126.5 9.5, 130 5.5 C 133.5 9.5, 133 16, 130 22 Z"
          stroke="#800009"
          strokeWidth={1.55}
          fill="#FFF0D0"
        />
        <path
          className="parchment-divider-floral"
          pathLength={100}
          d="M 129 22 C 123 19, 118.5 14, 120 8.5 C 124.5 10, 127.5 15, 129 22 Z"
          stroke="#800009"
          strokeWidth={1.5}
          fill="#FFF0D0"
        />
        <path
          className="parchment-divider-floral"
          pathLength={100}
          d="M 131 22 C 137 19, 141.5 14, 140 8.5 C 135.5 10, 132.5 15, 131 22 Z"
          stroke="#800009"
          strokeWidth={1.5}
          fill="#FFF0D0"
        />
        <path
          className="parchment-divider-floral"
          pathLength={100}
          d="M 127.5 22.5 C 121 22.5, 116 19.5, 115.5 15.5 C 119.5 15.5, 124 18, 127.5 22.5 Z"
          stroke="#800009"
          strokeWidth={1.45}
          fill="#FFF0D0"
        />
        <path
          className="parchment-divider-floral"
          pathLength={100}
          d="M 132.5 22.5 C 139 22.5, 144 19.5, 144.5 15.5 C 140.5 15.5, 136 18, 132.5 22.5 Z"
          stroke="#800009"
          strokeWidth={1.45}
          fill="#FFF0D0"
        />

        {/* Right horizontal line & arrowhead + swirl */}
        <path
          className="parchment-divider-stroke"
          pathLength={100}
          d="M 157 15 L 246 15"
          stroke="#F59E0B"
          strokeWidth={1.85}
          strokeLinecap="round"
        />
        <path
          className="parchment-divider-stroke"
          pathLength={100}
          d="M 240 11.2 L 247 15 L 240 18.8"
          stroke="#F59E0B"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="parchment-divider-stroke"
          pathLength={100}
          d="M 146 15.5 C 153 15.5, 158 10, 164 10.5 C 168.5 11, 169.5 15.5, 165.5 16.5 C 162.5 17, 161.5 14, 163.5 13"
          stroke="#F59E0B"
          strokeWidth={1.7}
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

