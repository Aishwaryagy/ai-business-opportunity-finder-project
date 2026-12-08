import React from 'react';

/**
 * Illustrated Pastel Background Layer
 * Variants:
 *  - 'auth'      : Pastel pink, mint green, and soft white flowing shapes & clouds (Login / Registration)
 *  - 'cityscape' : Lavender & soft sky blue illustrated cityscape with drifting clouds (Dashboard)
 *  - 'soft'      : Calm pastel lavender, sky blue, mint & blush ambient edge illustrations (Workspace pages)
 *
 * Automatically adapts to both Light (pastel) and Dark (muted slate-lavender) themes.
 */
export default function PastelBackground({ variant = 'soft', isDark = false }) {
  if (variant === 'auth') {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #1E1C2E 0%, #1B272B 52%, #241F2D 100%)'
            : 'linear-gradient(135deg, #FDF2F8 0%, #FFFFFF 46%, #ECFDF5 100%)',
        }}
      >
        {/* Top-left pastel blush halo */}
        <div
          className="absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full animate-float-slow"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(242,154,192,0.16) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(251,207,232,0.65) 0%, transparent 70%)',
          }}
        />
        {/* Bottom-right pastel mint halo */}
        <div
          className="absolute -bottom-28 -right-24 w-[480px] h-[480px] rounded-full animate-float-slow"
          style={{
            animationDelay: '3s',
            background: isDark
              ? 'radial-gradient(circle, rgba(82,209,166,0.15) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(167,243,208,0.62) 0%, transparent 70%)',
          }}
        />

        {/* Illustrated flowing pastel ribbons & subtle botanical/growth shapes around edges */}
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Floating soft clouds */}
          <g className="animate-drift-gentle" opacity={isDark ? '0.16' : '0.85'}>
            <path
              d="M110 155 C110 138 126 126 144 128 C152 112 174 108 190 118 C206 114 226 126 226 144 C236 147 242 156 240 166 C238 175 230 180 218 180 L124 180 C114 180 110 168 110 155 Z"
              fill={isDark ? '#F29AC0' : '#FFFFFF'}
            />
            <path
              d="M1180 130 C1180 115 1194 104 1210 106 C1218 92 1240 88 1255 98 C1270 95 1288 106 1288 122 C1297 125 1302 133 1300 142 C1298 150 1290 154 1279 154 L1194 154 C1184 154 1180 143 1180 130 Z"
              fill={isDark ? '#52D1A6' : '#FFFFFF'}
            />
          </g>

          {/* Bottom-left soft pink wave */}
          <path
            d="M0 710 C180 650 320 740 520 785 C680 820 820 860 980 900 L0 900 Z"
            fill={isDark ? 'rgba(242,154,192,0.10)' : 'rgba(251,207,232,0.45)'}
          />
          {/* Bottom-right soft mint wave */}
          <path
            d="M480 900 C690 825 890 730 1120 745 C1270 755 1365 710 1440 670 L1440 900 Z"
            fill={isDark ? 'rgba(82,209,166,0.11)' : 'rgba(167,243,208,0.48)'}
          />

          {/* Subtle illustrated storefront & growth line silhouette on left edge */}
          <g opacity={isDark ? '0.24' : '0.55'}>
            <rect x="64" y="690" width="54" height="110" rx="10" fill={isDark ? '#40344A' : '#F9A8D4'} />
            <rect x="128" y="640" width="62" height="160" rx="10" fill={isDark ? '#2D4742' : '#6EE7B7'} />
            <rect x="78" y="712" width="12" height="12" rx="3" fill="#FFFFFF" opacity="0.7" />
            <rect x="96" y="712" width="12" height="12" rx="3" fill="#FFFFFF" opacity="0.7" />
            <rect x="144" y="666" width="12" height="14" rx="3" fill="#FFFFFF" opacity="0.7" />
            <rect x="164" y="666" width="12" height="14" rx="3" fill="#FFFFFF" opacity="0.7" />
            <rect x="144" y="692" width="12" height="14" rx="3" fill="#FFFFFF" opacity="0.7" />
            <rect x="164" y="692" width="12" height="14" rx="3" fill="#FFFFFF" opacity="0.7" />
          </g>

          {/* Subtle rising growth bars & leaf motif on right edge */}
          <g opacity={isDark ? '0.25' : '0.55'}>
            <rect x="1235" y="745" width="24" height="58" rx="8" fill={isDark ? '#32524B' : '#A7F3D0'} />
            <rect x="1268" y="710" width="24" height="93" rx="8" fill={isDark ? '#2D6055' : '#6EE7B7'} />
            <rect x="1301" y="668" width="24" height="135" rx="8" fill={isDark ? '#493750' : '#F9A8D4'} />
            <path
              d="M1226 730 Q1272 695 1335 645"
              stroke={isDark ? '#52D1A6' : '#34D399'}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="1335" cy="645" r="6" fill={isDark ? '#F29AC0' : '#EC4899'} />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'cityscape') {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, #1A1E30 0%, #20253B 58%, #252A44 100%)'
            : 'linear-gradient(180deg, #EEF2FF 0%, #E0F2FE 52%, #F5F3FF 100%)',
        }}
      >
        {/* Gentle radial sky glow behind central hero */}
        <div
          className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(139,136,248,0.14) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(255,255,255,0.85) 0%, transparent 72%)',
          }}
        />

        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Floating Pastel Clouds */}
          <g className="animate-drift-gentle" opacity={isDark ? '0.14' : '0.88'}>
            <path
              d="M180 140 C180 120 198 106 218 108 C228 90 256 84 274 96 C294 92 316 106 316 126 C328 130 334 140 332 151 C330 162 320 168 306 168 L198 168 C185 168 180 155 180 140 Z"
              fill={isDark ? '#8B88F8' : '#FFFFFF'}
            />
            <path
              d="M1060 112 C1060 96 1076 84 1094 86 C1102 72 1126 68 1142 78 C1158 74 1178 86 1178 102 C1188 106 1193 114 1191 124 C1189 133 1180 138 1168 138 L1076 138 C1064 138 1060 127 1060 112 Z"
              fill={isDark ? '#7CB5FB' : '#FFFFFF'}
            />
            <path
              d="M660 88 C660 76 672 68 685 70 C692 60 708 58 720 65 C732 63 746 72 746 84 C753 86 757 93 755 100 C753 106 747 110 738 110 L672 110 C664 110 660 100 660 88 Z"
              fill={isDark ? '#8B88F8' : '#FFFFFF'}
            />
          </g>

          {/* Soft Distant Hills */}
          <path
            d="M0 740 Q260 660 560 725 T1140 705 Q1310 685 1440 720 L1440 900 L0 900 Z"
            fill={isDark ? 'rgba(124,181,251,0.08)' : 'rgba(191,219,254,0.55)'}
          />

          {/* Back Skyline Silhouette Layer (Lavender) */}
          <g fill={isDark ? '#2B314E' : '#DDD6FE'} opacity={isDark ? '0.68' : '0.82'}>
            <rect x="30" y="650" width="68" height="250" rx="10" />
            <rect x="118" y="610" width="84" height="290" rx="12" />
            <rect x="235" y="675" width="76" height="225" rx="10" />
            <rect x="350" y="635" width="66" height="265" rx="10" />
            <rect x="990" y="630" width="78" height="270" rx="12" />
            <rect x="1095" y="665" width="70" height="235" rx="10" />
            <rect x="1190" y="595" width="88" height="305" rx="12" />
            <rect x="1305" y="645" width="74" height="255" rx="10" />
          </g>

          {/* Front Illustrated Pastel Cityscape Layer (Soft Blue & Periwinkle) */}
          <g>
            {/* Left cluster */}
            <rect x="65" y="705" width="82" height="195" rx="12" fill={isDark ? '#323A5C' : '#C7D2FE'} />
            <rect x="165" y="660" width="96" height="240" rx="14" fill={isDark ? '#364166' : '#BFDBFE'} />
            <rect x="280" y="725" width="88" height="175" rx="12" fill={isDark ? '#2E3D58' : '#BAE6FD'} />
            <rect x="392" y="755" width="72" height="145" rx="10" fill={isDark ? '#313B5E' : '#DDD6FE'} />

            {/* Subtle central low skyline so center stays calm & spacious */}
            <rect x="520" y="790" width="86" height="110" rx="10" fill={isDark ? '#2A314C' : '#E0E7FF'} />
            <rect x="630" y="772" width="76" height="128" rx="10" fill={isDark ? '#2E3654' : '#DBEAFE'} />
            <rect x="735" y="795" width="94" height="105" rx="10" fill={isDark ? '#2A314C' : '#E0E7FF'} />
            <rect x="855" y="768" width="78" height="132" rx="10" fill={isDark ? '#303959' : '#D1FAE5'} opacity={isDark ? '0.6' : '0.85'} />

            {/* Right cluster */}
            <rect x="965" y="720" width="84" height="180" rx="12" fill={isDark ? '#343D61' : '#C7D2FE'} />
            <rect x="1068" y="672" width="98" height="228" rx="14" fill={isDark ? '#354368' : '#BFDBFE'} />
            <rect x="1188" y="710" width="86" height="190" rx="12" fill={isDark ? '#2E3F5A' : '#A7F3D0'} opacity={isDark ? '0.55' : '0.72'} />
            <rect x="1296" y="685" width="94" height="215" rx="14" fill={isDark ? '#373F63' : '#DDD6FE'} />
          </g>

          {/* Soft Glowing Building Windows */}
          <g fill={isDark ? '#9BA7D9' : '#FFFFFF'} opacity={isDark ? '0.28' : '0.75'}>
            <rect x="86" y="730" width="14" height="16" rx="4" />
            <rect x="112" y="730" width="14" height="16" rx="4" />
            <rect x="86" y="760" width="14" height="16" rx="4" />
            <rect x="112" y="760" width="14" height="16" rx="4" />

            <rect x="188" y="686" width="16" height="18" rx="4" />
            <rect x="218" y="686" width="16" height="18" rx="4" />
            <rect x="188" y="718" width="16" height="18" rx="4" />
            <rect x="218" y="718" width="16" height="18" rx="4" />
            <rect x="188" y="750" width="16" height="18" rx="4" />
            <rect x="218" y="750" width="16" height="18" rx="4" />

            <rect x="1092" y="698" width="16" height="18" rx="4" />
            <rect x="1122" y="698" width="16" height="18" rx="4" />
            <rect x="1092" y="730" width="16" height="18" rx="4" />
            <rect x="1122" y="730" width="16" height="18" rx="4" />

            <rect x="1320" y="712" width="16" height="18" rx="4" />
            <rect x="1350" y="712" width="16" height="18" rx="4" />
            <rect x="1320" y="744" width="16" height="18" rx="4" />
            <rect x="1350" y="744" width="16" height="18" rx="4" />
          </g>

          {/* Foreground Soft Ground Wave */}
          <path
            d="M0 848 Q360 820 720 848 T1440 842 L1440 900 L0 900 Z"
            fill={isDark ? '#1F2438' : '#E8EEFC'}
          />
        </svg>
      </div>
    );
  }

  // Default: 'soft' illustrated ambient background for inner workspace pages
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0"
      style={{
        background: isDark
          ? 'linear-gradient(155deg, #191D2C 0%, #1E2336 55%, #1A2130 100%)'
          : 'linear-gradient(155deg, #F5F3FF 0%, #F8FAFC 45%, #EFF6FF 78%, #ECFDF5 100%)',
      }}
    >
      <div
        className="absolute -top-24 right-8 w-[380px] h-[380px] rounded-full animate-float-slow"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(139,136,248,0.12) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(221,214,254,0.58) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-[12%] w-[420px] h-[320px] rounded-full animate-float-slow"
        style={{
          animationDelay: '4s',
          background: isDark
            ? 'radial-gradient(circle, rgba(82,209,166,0.09) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(186,230,253,0.48) 0%, transparent 70%)',
        }}
      />
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 785 C260 735 510 830 820 790 C1060 760 1260 720 1440 755 L1440 900 L0 900 Z"
          fill={isDark ? 'rgba(139,136,248,0.06)' : 'rgba(224,231,255,0.48)'}
        />
        <path
          d="M0 835 C340 805 640 870 1020 825 C1210 802 1350 818 1440 835 L1440 900 L0 900 Z"
          fill={isDark ? 'rgba(82,209,166,0.05)' : 'rgba(209,250,229,0.42)'}
        />
      </svg>
    </div>
  );
}
