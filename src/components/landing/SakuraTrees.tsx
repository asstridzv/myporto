// Each moving group has a local origin at the point where it joins its parent.
// The two crowns share petals and bark, but grow in different directions.
function SakuraArtwork() {
  return (
    <defs>
      <linearGradient id="sakura-wood" x1="0" x2="1" y1="0" y2="0">
        <stop stopColor="#422535" />
        <stop offset=".45" stopColor="#714044" />
        <stop offset=".85" stopColor="#975950" />
        <stop offset="1" stopColor="#bd7665" />
      </linearGradient>
      <radialGradient id="sakura-heart">
        <stop stopColor="#c3215c" />
        <stop offset=".55" stopColor="#eb5281" stopOpacity=".85" />
        <stop offset="1" stopColor="#fb8da2" stopOpacity="0" />
      </radialGradient>
      <g id="sakura-petal">
        <path d="M0 1Q-15-12-7-21Q-4-24-2-23L0-19L3-23C13-22 12-9 0 1Z" fill="currentColor" stroke="#c05676" strokeOpacity=".44" strokeWidth=".8" />
        <path d="M-1-4Q-9-15-4-20" stroke="#fff7ef" strokeWidth="1.8" opacity=".8" />
      </g>
      <path id="sakura-corolla" fill="currentColor" d="M-5-7Q-16-16-3-23L0-19L3-23Q16-16 5-7Q10-19 20-10L17-6L22-4Q19 10 8 2Q22 4 16 17L11 15L11 20Q-4 22 0 9Q3 20-10 19L-10 14L-15 15Q-20 3-7 2Q-20 10-23-4L-18-6L-21-10Q-10-20-5-7Z" />
      <g id="sakura-flower">
        <use href="#sakura-corolla" stroke="#c056766b" strokeWidth=".8" />
        <path d="M-3-10Q-7-16-4-20M10-4Q12-9 16-9M-11-3Q-16 1-20-4M5 7Q13 9 13 14M-5 7Q-11 9-12 12" stroke="#fff4ed" strokeWidth="1.7" opacity=".8" />
        <circle r="15" fill="url(#sakura-heart)" />
        <circle r="7.5" stroke="#ffe599" strokeWidth="2.6" strokeDasharray="2.4 3.5" />
        <circle r="2.9" fill="#a83053" />
      </g>
      <g id="sakura-bud">
        <path d="M0 0C-17-8-4-24 3-19C11-14 8-5 0 0Z" fill="#ee769b" stroke="#bd4b6b" />
        <path d="M-4-10Q-5-18 2-18" stroke="#ffd5d8" strokeWidth="3" />
        <path d="M0 2L-8-6L0-3L7-7Z" fill="#954051" />
      </g>
      <g id="sakura-leaf">
        <path d="M0 0Q-16-23 4-49Q20-16 0 0Z" fill="#9b9e66" stroke="#72734e" />
        <path d="M0 0L3-38M1-11L8-24M1-18L-5-29" stroke="#676c40" />
      </g>
      <g id="sakura-posy">
        <use href="#sakura-leaf" transform="translate(2 5) rotate(55) scale(.95)" />
        <use href="#sakura-bud" transform="translate(-9 -7) rotate(-45) scale(.83)" />
        <use href="#sakura-flower" color="#f899b1" transform="translate(13 -11) scale(.71)" />
        <use href="#sakura-flower" color="#fff2e8" transform="translate(-18 5) rotate(19) scale(.75)" />
        <use href="#sakura-flower" color="#ffc6d1" transform="translate(10 12) rotate(42) scale(.92)" />
      </g>
      <g id="sakura-top">
        <use href="#sakura-corolla" color="#ec7c95" transform="translate(11 11) rotate(-20) scale(1.84)" />
        <use href="#sakura-corolla" color="#f499ae" transform="translate(52 40) rotate(-6) scale(1.45)" />
        <use href="#sakura-corolla" color="#ffb6c1" transform="translate(91 21) rotate(32) scale(1.63)" />
        <use href="#sakura-corolla" color="#ffdee0" transform="translate(50 7) rotate(6) scale(1.58)" />
        <use href="#sakura-corolla" color="#ffefeb" transform="translate(20 29) rotate(23) scale(1.14)" />
        <use href="#sakura-corolla" color="#ef7894" transform="translate(91 4) rotate(-24) scale(1.15)" />
        <path d="M20 29h.1M50 7h.1M91 4h.1M52 40h.1" stroke="#d85c7b" strokeWidth="10" strokeLinecap="round" />
      </g>
      <g id="sakura-trunk">
        <path fill="url(#sakura-wood)" stroke="#5c323b" strokeWidth="3" d="M-42 650V209Q4 197 14 148Q36 193 19 244L41 231C40 291 11 325 30 386Q35 403 56 409Q46 437 34 444Q23 481 52 537Q87 581 64 641Q41 706 60 760L19 773Q8 699-42 650Z" />
        <path fill="#472738" opacity=".76" d="M-5 699V282L20 215Q-3 307 15 360C-16 425 10 505 35 548Q67 602 28 665Q9 714 37 765L20 775Q15 732-5 699Z" />
        <path fill="#c17a64" opacity=".74" d="M56 760Q30 728 42 679Q40 718 56 760ZM34 657Q58 602 30 549Q78 602 34 657ZM29 508Q-6 432 14 382Q0 434 29 508Z" />
        <path stroke="#502b3a" strokeWidth="3" d="M21 693Q69 584 18 538M26 533Q-7 462 25 428M16 411Q13 432 41 417Q15 443 16 411ZM14 343Q6 287 27 257" />
        <path stroke="#ffb995" strokeWidth="2" opacity=".66" d="M43 749Q26 701 54 633M50 617Q57 578 35 555M43 462Q15 417 29 393M9 483L17 512" />
      </g>
      <g id="sakura-roots">
        <ellipse cx="82" cy="845" rx="76" ry="12" fill="#d5897c" opacity=".18" />
        <ellipse cx="69" cy="845" rx="52" ry="6" fill="#864943" opacity=".17" />
        <path fill="#744049" stroke="#592d3a" strokeWidth="2.8" strokeLinejoin="round" d="M16 750Q26 824 10 844Q32 843 45 833Q58 855 91 859L77 842Q95 837 111 845Q129 851 150 840Q128 839 109 825C76 806 78 786 57 751" />
        <path fill="#492537" d="M16 747Q32 823 10 844Q30 842 46 831Q66 858 91 859C48 827 61 805 29 759Z" />
        <path fill="#ab6656" d="M38 722C42 789 62 806 80 819Q60 814 56 807Q70 831 106 833L128 840Q86 816 71 782Q54 761 38 722Z" />
        <path stroke="#4e2936" strokeWidth="3" strokeLinecap="round" d="M36 765Q48 810 35 826M52 786Q57 809 80 828M67 819Q77 835 103 835" />
        <path stroke="#e99a77" strokeWidth="2" strokeLinecap="round" d="M52 750Q75 804 90 815M76 823Q82 829 99 830" />
        <use href="#sakura-petal" color="#f4a1b2" transform="translate(33 857) rotate(112) scale(.66)" />
        <use href="#sakura-petal" color="#ee85a7" transform="translate(139 864) rotate(-78) scale(.76)" />
        <use href="#sakura-petal" color="#f8afbd" transform="translate(87 873) rotate(73) scale(.51)" />
        <use href="#sakura-flower" color="#ffc6d1" transform="translate(119 842) rotate(9) scale(.71 .55)" />
      </g>
    </defs>
  );
}

function Spray({ at, late = false }: { at: string; late?: boolean }) {
  return (
    <g transform={at}>
      <g className={late ? 'spray late' : 'spray'}>
        <path d="M-4 3Q55-45 96-5L121 15Q77-18 61-14Q31-11 0 8Z" fill="#794049" />
        <path d="M43-14L58-33L80-42M85-8L112-13L129-7M70-11Q56 17 37 17" stroke="#7d474d" strokeWidth="2.6" />
        <use href="#sakura-bud" transform="translate(78 -41) rotate(54)" />
        <use href="#sakura-bud" transform="translate(125 -9) rotate(105) scale(.78)" />
        <use href="#sakura-leaf" transform="translate(87 -7) rotate(143) scale(.74)" />
        <use href="#sakura-posy" transform="translate(29 -9) rotate(-25) scale(1.1)" />
        <use href="#sakura-flower" color="#fff3ee" transform="translate(75 -14) rotate(-13) scale(.86)" />
        <use href="#sakura-flower" color="#f793ad" transform="translate(41 22) rotate(22) scale(.69)" />
        <g transform="translate(118 12)">
          <g className="tassel">
            <path d="M-3-2Q24 27 3 69M12 25L-14 36M10 43L28 56" stroke="#8d4d50" strokeWidth="2.1" />
            <use href="#sakura-bud" transform="translate(27 56) rotate(128) scale(.71)" />
            <use href="#sakura-bud" transform="translate(3 69) rotate(192) scale(.65)" />
            <use href="#sakura-flower" color="#ffadbc" transform="translate(-10 37) scale(.72)" />
            <use href="#sakura-flower" color="#fff3ec" transform="translate(7 9) scale(.94)" />
            <g transform="translate(9 51)">
              <g className="flutter">
                <use href="#sakura-flower" color="#ffccda" />
              </g>
              <g className="detach"><use href="#sakura-petal" color="#fa91b1" /></g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

function Crown({ east }: { east: boolean }) {
  return (
    <g transform={east ? 'translate(15 257) rotate(-6) scale(.98 .88)' : 'translate(20 273)'}>
      <g className="bough">
        <path fill="#673743" d="M-32 45Q-21-38 51-81C94-106 98-171 177-184L209-191L209-181Q134-167 109-112Q86-73 56-53Q14-24 8 23Z" />
        <path fill="#99594f" d="M-4 4Q-3-30 47-64C109-104 100-158 187-183Q130-165 106-122Q89-85 52-55Q17-33-4 4Z" />
        <path d="M12-27L61-71L79-90M101-120Q124-168 194-183" stroke="#db9074" strokeWidth="2" />
        <path d="M65-88Q58-166 11-213Q75-169 78-99Z" fill="#633341" />
        <use href="#sakura-posy" transform="translate(38 -189) scale(1.23)" />
        <use href="#sakura-posy" transform="translate(58 -124) rotate(-35) scale(.85)" />
        <Spray at={east ? 'translate(88 -109) rotate(8) scale(.78)' : 'translate(101 -130) rotate(-7) scale(.71)'} />
        <g transform="translate(202 -185)">
          <g className="outer-limb">
            <path d="M-10-6C46-15 52-52 124-31Q170-32 193-61Q174-27 123-22C47-41 54 0-9 5Z" fill="#74404a" />
            <path d="M-3 0Q37-5 73-26M123-26L143-28" stroke="#cb8272" strokeWidth="2" />
            <use href="#sakura-posy" transform="translate(54 -19) scale(.93)" />
            <use href="#sakura-posy" transform="translate(156 -38) rotate(-13) scale(.81)" />
            <Spray at={east ? 'translate(97 -27) rotate(14) scale(1.03)' : 'translate(111 -25) rotate(6) scale(.93)'} late />
            <Spray at={east ? 'translate(6 1) rotate(23) scale(.95)' : 'translate(-7 0) rotate(16) scale(.77)'} />
          </g>
        </g>
      </g>
    </g>
  );
}

function SakuraTree({ east = false }: { east?: boolean }) {
  return (
    <svg className={east ? 'sakura-tree east' : 'sakura-tree west'} viewBox="0 0 500 900" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {!east && <SakuraArtwork />}
      <g transform="translate(0 212)">
        <g className="distant">
          <path d="M-11 33Q37-178 221-192Q387-234 451-127Q380-219 220-177Q27-145 7 45Z" fill="#965961" />
          <use href="#sakura-top" transform="translate(8 -204) scale(1.42)" />
          <use href="#sakura-top" transform="translate(142 -196) scale(1.13)" />
          <use href="#sakura-top" transform="translate(251 -185) scale(.98)" />
          <use href="#sakura-top" transform="translate(345 -185) rotate(12) scale(.84)" />
          <use href="#sakura-top" transform="translate(2 -139) rotate(26) scale(.98)" />
          <use href="#sakura-posy" transform="translate(235 -119) scale(1.55)" />
          <use href="#sakura-posy" transform="translate(365 -125) rotate(23) scale(1.18)" />
        </g>
      </g>
      <g className="bark">
        <use href="#sakura-trunk" />
        <g className="roots"><use href="#sakura-roots" /></g>
        <path d="M9 206Q14 125-10 81Q31 112 20 191Z" fill="#663742" />
        {east && <use href="#sakura-posy" transform="translate(46 410) rotate(-28) scale(.57)" />}
      </g>
      <Crown east={east} />
      <g className="foreground">
        <Spray at={east ? 'translate(-10 118) rotate(-8) scale(1.4)' : 'translate(-6 87) rotate(-14) scale(1.32)'} late />
        <Spray at={east ? 'translate(6 243) rotate(-41) scale(.77)' : 'translate(-9 255) rotate(-46) scale(.8)'} />
        <Spray at={east ? 'translate(38 536) rotate(-47) scale(.45)' : 'translate(15 422) rotate(-28) scale(.56)'} late />
      </g>
    </svg>
  );
}

export function SakuraTrees() {
  return <><SakuraTree /><SakuraTree east /></>;
}
