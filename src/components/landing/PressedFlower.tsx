export function PressedFlower() {
  return (
    <svg className="pressed-flower" viewBox="0 0 195 300" fill="none" aria-hidden="true">
      <g stroke="#56653f" strokeLinecap="round" strokeLinejoin="round">
        <path d="M146 296C102 233 103 148 66 83M107 203C126 166 133 149 149 127M122 244C91 211 75 185 41 174" strokeWidth="3" />
        <path d="M110 199C112 152 111 125 148 93C145 118 155 152 110 199Z" fill="#9fa679" />
        <path d="M117 236C73 221 36 201 19 164C59 179 73 164 117 236Z" fill="#a9b684" />
        <path d="M125 258C128 217 150 187 190 181C161 208 170 223 125 258Z" fill="#77865b" />
        <path d="M99 169C79 145 56 142 44 146C67 153 73 161 99 169Z" fill="#849365" />
        <path d="M111 196Q124 158 137 121M112 231Q84 195 43 181M126 257Q140 221 169 199" />
      </g>
      <defs>
        <g id="cosmos-head" stroke="var(--vein, #ac4a61)" strokeLinejoin="round">
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45}) scale(${i % 2 ? '1 .91' : '.97 1'})`}>
              <path d="M-4 0C-15-8-30-35-23-55C-20-64-15-60-11-62C-6-72-2-62 4-66C14-70 15-62 19-60C33-56 13-9 4 0Z" fill={i % 2 ? 'var(--shaded, #ef96aa)' : 'var(--petal, #f8bdc9)'} />
              <path d="M1-8Q-7-27-10-49M4-10Q9-30 9-44M-3-9L-14-31" fill="none" opacity=".48" />
            </g>
          ))}
          <circle r="14" stroke="#9e5726" fill="#ffbf4e" />
          <circle r="9" stroke="#98491a" fill="none" strokeWidth="3" strokeDasharray="2 3" />
          <circle r="4" stroke="#bb6c2b" fill="none" strokeWidth="4" strokeDasharray="1 2" />
        </g>
      </defs>
      <use href="#cosmos-head" transform="translate(70 76) rotate(-14)" />
    </svg>
  );
}

export function Blossom() {
  return (
    <svg className="blossom" viewBox="-73 -73 146 146" aria-hidden="true">
      <use href="#cosmos-head" />
    </svg>
  );
}
