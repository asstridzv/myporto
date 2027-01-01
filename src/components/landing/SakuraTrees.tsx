// Each moving group has a local origin at the point where it joins its parent.
// The two crowns share petals and bark, but grow in different directions.
function SakuraArtwork() {
  return (
    <defs>
      <linearGradient id="sakura-wood" x1="0" x2="1" y1="0" y2="0">
        <stop stopColor="#422535" />
        <stop offset=".28" stopColor="#714044" />
        <stop offset=".53" stopColor="#975950" />
        <stop offset=".64" stopColor="#bd7665" />
        <stop offset="1" stopColor="#754047" />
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
      <g id="sakura-trunk" strokeLinejoin="round">
        <path fill="#c58077" opacity=".16" d="M6 840Q13 821 75 818Q134 816 155 837Q136 843 105 844Q80 858 13 848Z" />
        <path fill="url(#sakura-wood)" stroke="#5c323b" strokeWidth="3" d="
          M-42 647V209Q4 197 14 148Q36 193 19 244L41 231C40 291 11 325 30 386Q35 403 56 409Q46 437 34 444Q23 481 52 537
          C86 589 59 628 63 677C66 712 78 723 81 759
          C85 799 123 803 144 836C122 831 109 844 83 836
          C91 843 103 842 108 849C78 856 61 841 45 840
          C30 839 24 847 7 844C24 815 9 788 12 758C15 715-13 672-42 647Z" />
        <path fill="#472738" opacity=".8" d="M-5 687V282L20 215Q-3 307 15 360C-16 425 10 505 35 548C66 604 19 641 32 699C40 737 51 762 31 801Q37 766 23 740C32 792 15 808 33 836L10 840C24 814 9 787 12 758Q13 717-5 687Z" />
        <path fill="#c17a64" opacity=".74" d="M67 738C41 704 38 675 55 631C47 681 59 700 67 738ZM34 657Q58 602 30 549Q78 602 34 657ZM29 508Q-6 432 14 382Q0 434 29 508Z" />
        <path stroke="#502b3a" strokeWidth="3" d="M21 693Q69 584 18 538M26 533Q-7 462 25 428M16 411Q13 432 41 417Q15 443 16 411ZM14 343Q6 287 27 257" />
        <path stroke="#ffb995" strokeWidth="2" opacity=".66" d="M46 699Q36 678 54 633M50 617Q57 578 35 555M43 462Q15 417 29 393M9 483L17 512" />
      </g>
      <g id="sakura-roots" strokeLinecap="round">
        <path fill="#532c3d" d="M40 712C70 751 50 787 77 824C68 818 62 805 56 798Q59 822 82 837C38 820 47 797 49 774Q53 740 40 712Z" />
        <path fill="#683642" d="M65 741C74 792 86 806 127 825C99 817 90 833 68 799Q76 803 79 804Q64 780 65 741Z" />
        <path fill="#492537" d="M63 807C83 831 92 827 121 835Q99 842 82 835Q73 830 63 807Z" />
        <path fill="#b5705b" d="M45 769C42 812 62 832 96 845C61 843 54 830 40 827Q29 821 45 769Z" />
        <path stroke="#e99a77" strokeWidth="2.4" d="M65 713C81 755 62 793 116 812M41 792Q40 823 80 836M23 784Q25 817 15 832" />
        <path fill="#86905c" d="M8 844Q9 834 5 824Q13 829 14 837Q15 826 24 820Q19 830 18 839Q26 832 35 835Q28 843 8 844ZM117 838Q124 831 122 818Q130 825 127 834Q138 815 151 817Q137 824 134 833Q145 826 154 835Q139 834 128 841Z" />
        <path fill="#b0b77e" d="M9 844Q17 836 29 837Q21 843 9 844ZM121 839Q132 830 147 836Q134 842 121 839Z" />
        <use href="#sakura-petal" color="#f4a1b2" transform="translate(40 851) rotate(110) scale(.6)" />
        <use href="#sakura-petal" color="#ee85a7" transform="translate(145 850) rotate(-61) scale(.48)" />
        <use href="#sakura-petal" color="#f8afbd" transform="translate(75 866) rotate(73) scale(.51)" />
        <use href="#sakura-flower" color="#ffc6d1" transform="translate(118 847) rotate(-7) scale(.59 .4)" />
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
