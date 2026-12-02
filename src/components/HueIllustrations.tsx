import React from 'react';

interface IllustrationProps {
  kind: 'thuy-xuan' | 'com-hen' | 'che-hue' | 'banh-ep';
  className?: string;
}

export const HueIllustration: React.FC<IllustrationProps> = ({ kind, className = '' }) => {
  if (kind === 'thuy-xuan') {
    return (
      <svg
        viewBox="0 0 600 450"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Minh họa Làng hương Thủy Xuân và Phá Tam Giang"
      >
        <defs>
          <linearGradient id="skyTx" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5ECE3" />
            <stop offset="60%" stopColor="#E9D8C8" />
            <stop offset="100%" stopColor="#D7C3AE" />
          </linearGradient>
          <linearGradient id="waterTx" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#475569" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill="url(#skyTx)" />
        <circle cx="460" cy="110" r="56" fill="#FDE68A" opacity="0.7" />
        <path d="M0 245 Q150 205 320 235 T600 220 L600 280 L0 280 Z" fill="#C7B7A6" opacity="0.55" />
        <rect x="0" y="275" width="600" height="175" fill="url(#waterTx)" />
        <path d="M40 315 H220 M310 340 H520 M90 385 H260 M360 405 H540" stroke="#FAF6EE" strokeWidth="2" strokeOpacity="0.4" strokeLinecap="round" />

        {/* Bo huong do - tim - vang */}
        <g transform="translate(175, 290)">
          {Array.from({ length: 19 }).map((_, idx) => {
            const angle = -75 + idx * 8.3;
            const color = idx % 3 === 0 ? '#B91C1C' : idx % 3 === 1 ? '#6D28D9' : '#D97706';
            return (
              <g key={idx} transform={`rotate(${angle})`}>
                <line x1="0" y1="0" x2="0" y2="-115" stroke="#92400E" strokeWidth="2.5" />
                <line x1="0" y1="-45" x2="0" y2="-118" stroke={color} strokeWidth="5.5" strokeLinecap="round" />
              </g>
            );
          })}
          <ellipse cx="0" cy="2" rx="22" ry="8" fill="#78350F" />
        </g>

        <g transform="translate(305, 305) scale(0.85)">
          {Array.from({ length: 17 }).map((_, idx) => {
            const angle = -70 + idx * 8.7;
            const color = idx % 2 === 0 ? '#D97706' : '#0F766E';
            return (
              <g key={idx} transform={`rotate(${angle})`}>
                <line x1="0" y1="0" x2="0" y2="-105" stroke="#92400E" strokeWidth="2.5" />
                <line x1="0" y1="-40" x2="0" y2="-108" stroke={color} strokeWidth="5" strokeLinecap="round" />
              </g>
            );
          })}
          <ellipse cx="0" cy="2" rx="20" ry="7" fill="#78350F" />
        </g>

        {/* Nha cho Dam Chuon */}
        <g transform="translate(430, 235)">
          <line x1="25" y1="45" x2="25" y2="115" stroke="#573923" strokeWidth="4" />
          <line x1="115" y1="45" x2="115" y2="115" stroke="#573923" strokeWidth="4" />
          <line x1="70" y1="45" x2="70" y2="115" stroke="#573923" strokeWidth="4" />
          <rect x="12" y="42" width="116" height="8" fill="#785032" rx="2" />
          <path d="M5 42 L70 2 L135 42 Z" fill="#92400E" />
          <path d="M18 42 L70 10 L122 42 Z" fill="#B45309" opacity="0.6" />
        </g>
      </svg>
    );
  }

  if (kind === 'com-hen') {
    return (
      <svg
        viewBox="0 0 600 450"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Minh họa tô Cơm hến Cồn Hến xứ Huế"
      >
        <rect width="600" height="450" fill="#EFE8DC" />
        <circle cx="300" cy="230" r="158" fill="#DDD2C2" />
        {/* To su co dien */}
        <circle cx="300" cy="222" r="142" fill="#FAF8F4" stroke="#4C1D95" strokeWidth="6" />
        <circle cx="300" cy="222" r="126" fill="#F5F0E6" stroke="#1E3A8A" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Com trang */}
        <circle cx="300" cy="222" r="108" fill="#FFFFFF" />
        {/* Rau thom & bap chuoi */}
        <path d="M210 215 Q245 150 310 175 Q265 215 210 215 Z" fill="#15803D" opacity="0.85" />
        <path d="M225 255 Q270 295 335 280 Q285 245 225 255 Z" fill="#86198F" opacity="0.7" />
        {/* Hen xao & top mo */}
        <circle cx="330" cy="210" r="34" fill="#92400E" opacity="0.85" />
        <circle cx="318" cy="202" r="7" fill="#D97706" />
        <circle cx="342" cy="216" r="6" fill="#B45309" />
        <circle cx="326" cy="224" r="7" fill="#F59E0B" />
        {/* Dau phong & ot sa te */}
        <ellipse cx="275" cy="195" rx="9" ry="6" fill="#D97706" />
        <ellipse cx="292" cy="182" rx="8" ry="5" fill="#B45309" />
        <ellipse cx="262" cy="232" rx="9" ry="6" fill="#D97706" />
        <circle cx="300" cy="222" r="12" fill="#B91C1C" opacity="0.9" />
        {/* Chen nuoc hen ben canh */}
        <circle cx="485" cy="335" r="54" fill="#FAF8F4" stroke="#1E3A8A" strokeWidth="4" />
        <circle cx="485" cy="335" r="42" fill="#E2D9C5" />
        <circle cx="478" cy="330" r="5" fill="#15803D" />
        <circle cx="493" cy="340" r="4" fill="#15803D" />
      </svg>
    );
  }

  if (kind === 'che-hue') {
    return (
      <svg
        viewBox="0 0 600 450"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Minh họa Chè Huế hạt sen và bột lọc heo quay"
      >
        <rect width="600" height="450" fill="#F3ECE2" />
        {/* Mam go */}
        <ellipse cx="300" cy="255" rx="220" ry="130" fill="#78350F" opacity="0.16" />
        {/* Chen che 1 - Bot loc heo quay */}
        <g transform="translate(215, 225)">
          <circle cx="0" cy="0" r="95" fill="#FAF7F2" stroke="#5B21B6" strokeWidth="5" />
          <circle cx="0" cy="0" r="78" fill="#FDE68A" opacity="0.65" />
          {/* Vien bot loc trong */}
          <circle cx="-24" cy="-16" r="17" fill="#FFFBEB" fillOpacity="0.8" stroke="#D97706" strokeWidth="1.5" />
          <rect x="-31" y="-23" width="14" height="14" rx="3" fill="#9A3412" />
          <circle cx="20" cy="-18" r="18" fill="#FFFBEB" fillOpacity="0.8" stroke="#D97706" strokeWidth="1.5" />
          <rect x="13" y="-25" width="14" height="14" rx="3" fill="#9A3412" />
          <circle cx="0" cy="20" r="18" fill="#FFFBEB" fillOpacity="0.8" stroke="#D97706" strokeWidth="1.5" />
          <rect x="-7" y="13" width="14" height="14" rx="3" fill="#9A3412" />
          {/* Soi gung */}
          <path d="M-40 10 L-22 25 M25 12 L42 22" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </g>
        {/* Chen che 2 - Hat sen dau biec */}
        <g transform="translate(405, 200)">
          <circle cx="0" cy="0" r="78" fill="#FAF7F2" stroke="#1E3A8A" strokeWidth="4" />
          <circle cx="0" cy="0" r="64" fill="#DDD6FE" opacity="0.7" />
          <circle cx="-18" cy="-12" r="10" fill="#FDE68A" />
          <circle cx="15" cy="-16" r="10" fill="#FDE68A" />
          <circle cx="22" cy="14" r="10" fill="#FDE68A" />
          <circle cx="-12" cy="18" r="10" fill="#FDE68A" />
          <circle cx="0" cy="2" r="10" fill="#FBBF24" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 450"
      className={`w-full h-full object-cover ${className}`}
      role="img"
      aria-label="Minh họa Bánh ép Huế giòn thơm cùng rau răm đồ chua"
    >
      <rect width="600" height="450" fill="#EFE7DA" />
      {/* Dia gom */}
      <circle cx="285" cy="225" r="145" fill="#FAF8F4" stroke="#D6CEBE" strokeWidth="6" />
      <circle cx="285" cy="225" r="120" fill="#F5EFE6" />
      {/* Banh ep vang gion */}
      <circle cx="270" cy="210" r="76" fill="#FDE047" opacity="0.75" stroke="#CA8A04" strokeWidth="2" />
      <circle cx="305" cy="240" r="74" fill="#FEF08A" opacity="0.88" stroke="#CA8A04" strokeWidth="2" />
      {/* Trung & hanh la */}
      <circle cx="305" cy="238" r="32" fill="#F59E0B" opacity="0.7" />
      <circle cx="288" cy="224" r="5" fill="#15803D" />
      <circle cx="318" cy="246" r="5" fill="#15803D" />
      <circle cx="312" cy="218" r="4" fill="#B91C1C" />
      <circle cx="294" cy="256" r="4" fill="#B91C1C" />
      {/* Chen mam nem */}
      <circle cx="475" cy="315" r="52" fill="#FAF8F4" stroke="#78350F" strokeWidth="4" />
      <circle cx="475" cy="315" r="38" fill="#9A3412" opacity="0.9" />
      <circle cx="470" cy="310" r="4" fill="#FEF08A" />
      <circle cx="484" cy="322" r="4" fill="#EF4444" />
    </svg>
  );
};
