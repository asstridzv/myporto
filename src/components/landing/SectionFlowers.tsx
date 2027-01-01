import type { ReactNode } from 'react';
import { MovableFlower } from './FlowerStickers';

type Arrangement = { className: string; label: string; viewBox: string; children: ReactNode };

function Botanical({ className, label, viewBox, children }: Arrangement) {
  return (
    <MovableFlower className={className} label={label}>
      <svg className="botanical" viewBox={viewBox} fill="none" aria-hidden="true">{children}</svg>
    </MovableFlower>
  );
}

// These pressed specimens share the portrait's cosmos petals and their paper colors.
export function FlowerSprig() {
  return (
    <Botanical className="sprig" label="Pressed cosmos sprig" viewBox="0 0 134 222">
      <g stroke="#657048" strokeLinecap="round" strokeLinejoin="round">
        <path d="M95 216C55 165 75 93 46 48M70 154Q71 109 110 88M72 169Q60 130 22 125" strokeWidth="2.5" />
        <path d="M68 139Q22 110 19 82C45 83 60 101 68 139Z" fill="#98a472" />
        <path d="M72 164C83 138 101 140 128 114Q128 153 72 164Z" fill="#b0ba89" />
        <path d="M67 108C70 78 66 59 92 41C88 76 99 80 67 108Z" fill="#8c9b6a" />
        <path d="M68 137Q41 97 29 91M70 165L114 133M67 108L85 62M70 163Q52 141 30 131" />
      </g>
      <use href="#cosmos-head" transform="translate(46 48) rotate(-13) scale(.64)" />
      <use href="#cosmos-head" className="honey" transform="translate(109 86) rotate(11) scale(.33)" />
      <use href="#cosmos-head" className="ivory" transform="translate(23 125) rotate(6) scale(.27)" />
      <path d="M42 184l74-18-2 7 5 4-2 5 4 5-76 18 2-6-4-5 2-5Z" fill="#e5c895" fillOpacity=".8" />
    </Botanical>
  );
}

export function FlowerVine() {
  return (
    <Botanical className="vine" label="Flowering vine" viewBox="0 0 296 120">
      <g stroke="#69744f" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 61C70 120 163 31 210 56S269 103 288 60M122 66Q166 74 177 98M72 80Q86 61 80 43" strokeWidth="2.2" />
        <path d="M44 80Q16 80 16 43Q36 51 44 80ZM91 76Q68 107 37 95Q47 84 91 76Z" fill="#a2af79" />
        <path d="M129 63Q120 27 88 20Q101 54 129 63ZM160 80Q134 76 114 102Q154 104 160 80Z" fill="#889962" />
        <path d="M222 64Q225 25 268 22Q265 47 222 64ZM253 83Q286 83 292 46Q272 51 253 83Z" fill="#aab581" />
        <path d="M22 55L44 80M64 91L91 76M101 30L129 63M134 95L159 81M222 64L253 32M253 83L285 60" />
      </g>
      <use href="#cosmos-head" transform="translate(183 44) rotate(-18) scale(.61)" />
      <use href="#cosmos-head" className="honey" transform="translate(76 42) rotate(12) scale(.39)" />
      <use href="#cosmos-head" className="ivory" transform="translate(241 84) rotate(7) scale(.43)" />
      <use href="#cosmos-head" transform="translate(178 98) rotate(8) scale(.26)" />
    </Botanical>
  );
}

export function FlowerPin() {
  return (
    <Botanical className="pin" label="Flower pin" viewBox="0 0 102 84">
      <path d="M53 48Q67 14 99 15Q87 40 53 48ZM48 57Q26 33 4 53Q21 67 48 57Z" fill="#a4b383" stroke="#67744c" strokeWidth="1.5" />
      <use href="#cosmos-head" transform="translate(38 34) rotate(16) scale(.48)" />
      <use href="#cosmos-head" className="ivory" transform="translate(73 57) rotate(-12) scale(.36)" />
    </Botanical>
  );
}

export function PrizeFlower() {
  return (
    <Botanical className="prize-flower" label="Golden flower ribbon" viewBox="0 0 138 162">
      <g stroke="#983954" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M58 78Q51 116 19 132L43 133L53 150Q79 114 72 77Z" fill="#db7c94" />
        <path d="M63 79Q67 134 98 157L103 132L124 126Q94 119 82 72Z" fill="#f3a4b7" />
        <path d="M61 99Q57 116 46 126M81 98Q83 117 96 130" stroke="#fff1d0" />
      </g>
      <circle cx="69" cy="60" r="48" fill="#ffefc1" stroke="#c48c3c" strokeWidth="1.8" strokeDasharray="3 4" />
      <use href="#cosmos-head" className="honey" transform="translate(69 60) rotate(8) scale(.64)" />
      <path d="M13 12Q14 26 25 28Q14 29 13 42Q11 29 2 28Q12 26 13 12ZM123 66Q125 79 135 81Q125 83 123 97Q121 83 112 81Q122 78 123 66Z" fill="#ffc766" stroke="#ba773c" />
    </Botanical>
  );
}

export function Bouquet() {
  return (
    <Botanical className="bouquet" label="Farewell bouquet" viewBox="0 0 192 208">
      <g stroke="#acbb86" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
        <path d="M85 198Q118 104 88 40M109 201Q87 95 37 79M87 201Q101 108 153 72M97 159L166 114M96 156L14 106" />
        <path d="M93 154Q66 119 6 121Q38 154 93 154ZM102 158Q126 124 184 123Q148 158 102 158Z" fill="#86976c" />
        <path d="M76 108Q52 38 10 19Q6 82 76 108ZM112 100Q117 46 174 14Q166 81 112 100Z" fill="#a7af7e" />
        <path d="M24 41L76 108M112 100L154 41M93 154L34 131M102 158L155 133" stroke="#65734d" strokeWidth="1.4" />
      </g>
      <use href="#cosmos-head" transform="translate(89 48) rotate(-22) scale(.64)" />
      <use href="#cosmos-head" className="honey" transform="translate(147 81) rotate(7) scale(.51)" />
      <use href="#cosmos-head" className="ivory" transform="translate(44 87) rotate(-6) scale(.54)" />
      <use href="#cosmos-head" className="lilac" transform="translate(97 107) rotate(18) scale(.39)" />
      <path d="M96 158C0 96 45 196 96 158C174 108 161 185 96 158Q83 184 54 193M96 158Q110 182 142 191" stroke="#ffb8c5" strokeWidth="4" strokeLinecap="round" />
    </Botanical>
  );
}
