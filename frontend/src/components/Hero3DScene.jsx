import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, MapPin, Sparkles, BarChart3 } from 'lucide-react';

/**
 * Interactive 3D Pastel Hero Scene
 * Combines:
 *  - Real-time 3D-projected rotating pastel AI globe & connected neural nodes on HTML5 Canvas
 *  - CSS 3D perspective stage with gentle mouse-parallax tilt (respects prefers-reduced-motion)
 *  - Isometric 3D pastel miniature business city towers on a translucent glass platform
 *  - Floating 3D-elevated pastel opportunity score, growth analytics, and location insight cards
 */
export default function Hero3DScene({ isDark = false }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 4, ry: -6 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Real-time 3D rotating pastel AI globe with connected nodes & orbital rings
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = null;
    let angleY = 0.4;
    const tiltX = 0.28;

    const palette = isDark
      ? {
          ring: 'rgba(139, 136, 248, 0.28)',
          orbit: 'rgba(124, 181, 251, 0.28)',
          edge: 'rgba(165, 180, 252, 0.26)',
          nodes: ['#8B88F8', '#7CB5FB', '#52D1A6', '#F29AC0'],
          glowInner: 'rgba(139, 136, 248, 0.22)',
          glowOuter: 'rgba(82, 209, 166, 0.04)',
          sphereFillA: 'rgba(65, 72, 118, 0.48)',
          sphereFillB: 'rgba(34, 40, 66, 0.16)',
        }
      : {
          ring: 'rgba(109, 106, 232, 0.22)',
          orbit: 'rgba(91, 155, 248, 0.28)',
          edge: 'rgba(109, 106, 232, 0.22)',
          nodes: ['#6D6AE8', '#5B9BF8', '#2BA67D', '#E676A6'],
          glowInner: 'rgba(167, 139, 250, 0.30)',
          glowOuter: 'rgba(186, 230, 253, 0.02)',
          sphereFillA: 'rgba(255, 255, 255, 0.85)',
          sphereFillB: 'rgba(199, 210, 254, 0.32)',
        };

    // Deterministic Fibonacci sphere points for balanced 3D AI network distribution
    const nodeCount = 26;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const sphereNodes = Array.from({ length: nodeCount }, (_, i) => {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        color: palette.nodes[i % palette.nodes.length],
        size: i % 5 === 0 ? 4.4 : 2.9,
        pulseOffset: i * 0.45,
      };
    });

    // Precompute nearby connections between 3D nodes
    const edges = [];
    for (let i = 0; i < sphereNodes.length; i += 1) {
      for (let j = i + 1; j < sphereNodes.length; j += 1) {
        const dx = sphereNodes[i].x - sphereNodes[j].x;
        const dy = sphereNodes[i].y - sphereNodes[j].y;
        const dz = sphereNodes[i].z - sphereNodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.78) {
          edges.push([i, j]);
        }
      }
    }

    const project = (x, y, z, radius, cx, cy, rotY) => {
      // Rotate around Y axis
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      // Tilt around X axis
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const perspective = 3.2 / (3.2 - z2 * 0.65);
      return {
        sx: cx + x1 * radius * perspective,
        sy: cy + y2 * radius * perspective,
        z: z2,
        scale: perspective,
      };
    };

    const drawFrame = (timestamp) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || 340;
      const height = canvas.clientHeight || 340;

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.34;
      const t = (timestamp || 0) * 0.001;

      // Ambient pastel aura behind globe
      const aura = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius * 1.48);
      aura.addColorStop(0, palette.glowInner);
      aura.addColorStop(1, palette.glowOuter);
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Translucent 3D glass sphere body
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.32,
        cy - radius * 0.32,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, palette.sphereFillA);
      sphereGrad.addColorStop(1, palette.sphereFillB);
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Soft latitude & meridian wireframes
      ctx.strokeStyle = palette.ring;
      ctx.lineWidth = 1;

      // Latitude bands
      [-0.5, 0, 0.5].forEach((latY) => {
        const latR = Math.sqrt(1 - latY * latY);
        ctx.beginPath();
        for (let step = 0; step <= 48; step += 1) {
          const theta = (step / 48) * Math.PI * 2;
          const p = project(
            Math.cos(theta) * latR,
            latY,
            Math.sin(theta) * latR,
            radius,
            cx,
            cy,
            angleY
          );
          if (step === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      });

      // Meridian loops
      for (let m = 0; m < 4; m += 1) {
        const mAngle = (m / 4) * Math.PI;
        ctx.beginPath();
        for (let step = 0; step <= 48; step += 1) {
          const phi = (step / 48) * Math.PI * 2;
          const x = Math.cos(phi) * Math.cos(mAngle);
          const y = Math.sin(phi);
          const z = Math.cos(phi) * Math.sin(mAngle);
          const p = project(x, y, z, radius, cx, cy, angleY);
          if (step === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      }

      // Tilted outer AI orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.32);
      ctx.strokeStyle = palette.orbit;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.28, radius * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting AI satellite beacon
      const satAngle = t * 0.75;
      const satX = Math.cos(satAngle) * radius * 1.28;
      const satY = Math.sin(satAngle) * radius * 0.42;
      ctx.fillStyle = isDark ? '#52D1A6' : '#2BA67D';
      ctx.beginPath();
      ctx.arc(satX, satY, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? 'rgba(82, 209, 166, 0.25)' : 'rgba(43, 166, 125, 0.24)';
      ctx.beginPath();
      ctx.arc(satX, satY, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Project all sphere nodes
      const projected = sphereNodes.map((n) => ({
        ...n,
        ...project(n.x, n.y, n.z, radius, cx, cy, angleY),
      }));

      // Draw network edges
      ctx.lineWidth = 1.1;
      edges.forEach(([i, j]) => {
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.65, (avgZ + 1.15) * 0.34));
        ctx.strokeStyle = isDark
          ? `rgba(165, 180, 252, ${alpha.toFixed(2)})`
          : `rgba(109, 106, 232, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      });

      // Depth-sort nodes so front nodes render crisply over back nodes
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      sorted.forEach((n) => {
        const depthAlpha = Math.max(0.28, Math.min(1, (n.z + 1.2) * 0.58));
        const pulse = 1 + Math.sin(t * 2.2 + n.pulseOffset) * 0.16;
        const r = n.size * n.scale * pulse;

        ctx.globalAlpha = depthAlpha * 0.32;
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = depthAlpha;
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r, 0, Math.PI * 2);
        ctx.fill();

        // Tiny crisp white specular dot on foreground nodes
        if (n.z > 0.15) {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(n.sx - r * 0.28, n.sy - r * 0.28, r * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
      ctx.restore();

      if (!reducedMotion) {
        angleY += 0.0045;
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame(0);

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [isDark, reducedMotion]);

  const handleMouseMove = (event) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-10, Math.min(10, -normY * 14 + 3)),
      ry: Math.max(-12, Math.min(12, normX * 16 - 4)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 4, ry: -6 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="scene-3d-perspective relative w-full max-w-[560px] mx-auto select-none py-4"
      aria-label="Interactive 3D illustration of AI opportunity discovery, business cityscape, and market analytics"
    >
      {/* Soft pastel backdrop halos */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full blur-3xl pointer-events-none opacity-75"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 45% 45%, rgba(139,136,248,0.22), rgba(82,209,166,0.12) 50%, transparent 72%)'
            : 'radial-gradient(circle at 45% 45%, rgba(196,181,253,0.52), rgba(186,230,253,0.42) 48%, rgba(251,207,232,0.28) 72%, transparent 85%)',
        }}
      />

      {/* Interactive 3D Tilted Stage */}
      <div
        className="scene-3d-stage relative w-full min-h-[390px] sm:min-h-[450px] flex items-center justify-center"
        style={{
          transform: reducedMotion
            ? 'none'
            : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        }}
      >
        {/* Soft Drifting Pastel Clouds (Back Depth Layer) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 520 420"
          className="absolute inset-0 w-full h-full pointer-events-none animate-drift-gentle"
          style={{ transform: 'translateZ(-24px)' }}
        >
          <path
            d="M42 96 C42 82 54 72 68 74 C76 60 96 56 110 66 C124 62 140 74 140 88 C148 91 153 98 151 106 C149 114 142 118 132 118 L54 118 C46 118 42 108 42 96 Z"
            fill={isDark ? 'rgba(139,136,248,0.18)' : 'rgba(255,255,255,0.88)'}
          />
          <path
            d="M376 74 C376 63 386 55 398 56 C404 46 420 42 432 50 C444 48 456 56 456 68 C464 70 468 76 466 82 C464 89 458 92 450 92 L386 92 C379 92 376 84 376 74 Z"
            fill={isDark ? 'rgba(124,181,251,0.18)' : 'rgba(255,255,255,0.86)'}
          />
        </svg>

        {/* Center-Top 3D Rotating Pastel AI Globe Canvas */}
        <div
          className="relative z-10 w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] -mt-16 sm:-mt-20"
          style={{ transform: 'translateZ(20px)' }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            aria-hidden="true"
          />
        </div>

        {/* Bottom Isometric 3D Pastel Miniature Business City & Glass Platform */}
        <div
          className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 w-[310px] sm:w-[380px] pointer-events-none z-20"
          style={{ transform: 'translateZ(32px)' }}
        >
          <svg
            viewBox="0 0 420 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto drop-shadow-[0_22px_28px_rgba(93,95,180,0.18)]"
          >
            {/* Isometric Translucent Base Platform */}
            <polygon
              points="210,186 382,126 210,66 38,126"
              fill={isDark ? 'rgba(42, 50, 82, 0.82)' : 'rgba(255, 255, 255, 0.88)'}
              stroke={isDark ? 'rgba(139, 136, 248, 0.35)' : 'rgba(196, 206, 242, 0.9)'}
              strokeWidth="1.5"
            />
            <polygon
              points="38,126 210,186 210,196 38,136"
              fill={isDark ? '#252D4B' : '#DBEAFE'}
            />
            <polygon
              points="210,186 382,126 382,136 210,196"
              fill={isDark ? '#1D233D' : '#C7D2FE'}
            />

            {/* Subtle Road / Grid Lines on Isometric Platform */}
            <path
              d="M124 96 L296 156 M124 156 L296 96"
              stroke={isDark ? 'rgba(139,136,248,0.22)' : 'rgba(165,180,238,0.45)'}
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Building 1 (Left Lavender SaaS Tower) */}
            <g>
              <polygon
                points="116,120 148,131 148,72 116,61"
                fill={isDark ? '#5855B8' : '#A5B4FC'}
              />
              <polygon
                points="148,131 178,120 178,61 148,72"
                fill={isDark ? '#424096' : '#818CF8'}
              />
              <polygon
                points="148,72 178,61 146,50 116,61"
                fill={isDark ? '#7B78DE' : '#DDD6FE'}
              />
              {/* Lit windows */}
              <rect x="124" y="75" width="7" height="9" rx="1.5" fill="#FFFFFF" opacity="0.78" />
              <rect x="135" y="79" width="7" height="9" rx="1.5" fill="#FFFFFF" opacity="0.78" />
              <rect x="124" y="92" width="7" height="9" rx="1.5" fill="#FFFFFF" opacity="0.78" />
              <rect x="135" y="96" width="7" height="9" rx="1.5" fill="#FFFFFF" opacity="0.78" />
            </g>

            {/* Building 2 (Center Tall Mint & Blue Innovation Hub) */}
            <g>
              <polygon
                points="178,138 214,151 214,56 178,43"
                fill={isDark ? '#3B82A6' : '#93C5FD'}
              />
              <polygon
                points="214,151 248,138 248,43 214,56"
                fill={isDark ? '#296585' : '#60A5FA'}
              />
              <polygon
                points="214,56 248,43 212,30 178,43"
                fill={isDark ? '#68B4DA' : '#DBEAFE'}
              />
              {/* Windows */}
              <rect x="187" y="58" width="8" height="10" rx="2" fill="#FFFFFF" opacity="0.82" />
              <rect x="200" y="63" width="8" height="10" rx="2" fill="#FFFFFF" opacity="0.82" />
              <rect x="187" y="76" width="8" height="10" rx="2" fill="#FFFFFF" opacity="0.82" />
              <rect x="200" y="81" width="8" height="10" rx="2" fill="#FFFFFF" opacity="0.82" />
              <rect x="187" y="94" width="8" height="10" rx="2" fill="#FFFFFF" opacity="0.82" />
              <rect x="200" y="99" width="8" height="10" rx="2" fill="#FFFFFF" opacity="0.82" />
            </g>

            {/* Building 3 (Right Mint Storefront / Eco Business) */}
            <g>
              <polygon
                points="250,132 280,143 280,92 250,81"
                fill={isDark ? '#2D8A6B' : '#6EE7B7'}
              />
              <polygon
                points="280,143 308,132 308,81 280,92"
                fill={isDark ? '#216B52' : '#34D399'}
              />
              <polygon
                points="280,92 308,81 278,70 250,81"
                fill={isDark ? '#4DB894' : '#D1FAE5'}
              />
              <rect x="258" y="96" width="7" height="8" rx="1.5" fill="#FFFFFF" opacity="0.8" />
              <rect x="268" y="100" width="7" height="8" rx="1.5" fill="#FFFFFF" opacity="0.8" />
            </g>

            {/* Building 4 (Front-Right Pastel Pink Boutique Studio) */}
            <g>
              <polygon
                points="214,162 242,172 242,130 214,120"
                fill={isDark ? '#B35B85' : '#F9A8D4'}
              />
              <polygon
                points="242,172 268,162 268,120 242,130"
                fill={isDark ? '#8C4366' : '#F472B6'}
              />
              <polygon
                points="242,130 268,120 240,110 214,120"
                fill={isDark ? '#D97CA8' : '#FCE7F3'}
              />
              <rect x="222" y="135" width="7" height="8" rx="1.5" fill="#FFFFFF" opacity="0.82" />
              <rect x="232" y="139" width="7" height="8" rx="1.5" fill="#FFFFFF" opacity="0.82" />
            </g>
          </svg>
        </div>

        {/* Floating 3D Card 1 (Top-Left): AI Opportunity Score */}
        <div
          className="animate-float-3d-a absolute top-3 sm:top-5 left-0 sm:left-2 z-30 soft-panel px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center gap-3 max-w-[205px]"
          style={{
            boxShadow: isDark
              ? '0 18px 34px -10px rgba(6, 9, 20, 0.65)'
              : '0 18px 34px -10px rgba(109, 106, 232, 0.24)',
          }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 icon-3d-tile"
            style={{ background: 'linear-gradient(135deg, #6D6AE8 0%, #5B9BF8 100%)' }}
          >
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">
              Opportunity Score
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                92
              </span>
              <span className="text-[11px] font-bold text-[var(--accent-mint)]">/100 High</span>
            </div>
          </div>
        </div>

        {/* Floating 3D Card 2 (Top-Right): Growth Signal & Mini Bars */}
        <div
          className="animate-float-3d-b absolute top-14 sm:top-16 right-0 sm:right-1 z-30 soft-panel px-3.5 py-2.5 sm:px-4 sm:py-3 w-[168px] sm:w-[186px]"
          style={{
            boxShadow: isDark
              ? '0 18px 34px -10px rgba(6, 9, 20, 0.65)'
              : '0 18px 34px -10px rgba(43, 166, 125, 0.22)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-[var(--text-muted)] flex items-center gap-1">
              <BarChart3 className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
              Demand Trend
            </span>
            <span className="text-[11px] font-extrabold text-[var(--accent-mint)] flex items-center gap-0.5 tabular-nums">
              <TrendingUp className="w-3 h-3" />
              +34%
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-9 pt-1">
            {[38, 52, 46, 68, 82, 95].map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-md"
                style={{
                  height: `${h}%`,
                  background:
                    idx >= 4
                      ? 'linear-gradient(180deg, #2BA67D 0%, #6EE7B7 100%)'
                      : idx >= 2
                      ? 'linear-gradient(180deg, #5B9BF8 0%, #93C5FD 100%)'
                      : 'linear-gradient(180deg, #8B88F8 0%, #C7D2FE 100%)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Floating 3D Card 3 (Bottom-Left): Location Intelligence Pill */}
        <div
          className="animate-float-3d-b absolute bottom-8 sm:bottom-10 left-1 sm:left-3 z-30 soft-panel px-3.5 py-2 flex items-center gap-2.5"
          style={{
            animationDelay: '2.4s',
            boxShadow: isDark
              ? '0 16px 28px -10px rgba(6, 9, 20, 0.65)'
              : '0 16px 28px -10px rgba(230, 118, 166, 0.24)',
          }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 icon-3d-tile"
            style={{ background: 'linear-gradient(135deg, #E676A6 0%, #F472B6 100%)' }}
          >
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[var(--text-primary)] leading-tight">
              Location Match
            </div>
            <div className="text-[10px] font-medium text-[var(--text-muted)]">
              City &amp; District Insights
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
