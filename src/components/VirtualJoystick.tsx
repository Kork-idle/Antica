import React, { useCallback, useEffect, useRef, useState } from 'react';

interface VirtualJoystickProps {
  onDirectionChange: (dx: number, dy: number) => void;
  className?: string;
}

const MAX_RADIUS = 32;
const DEADZONE = 8;

function vectorToGridDir(x: number, y: number): { dx: number; dy: number } {
  const dist = Math.hypot(x, y);
  if (dist < DEADZONE) return { dx: 0, dy: 0 };

  const angle = Math.atan2(y, x); // -PI..PI, 0 = right, PI/2 = down
  const octant = Math.round(angle / (Math.PI / 4));
  // octant: 0=R, 1=DR, 2=D, 3=DL, 4/-4=L, -3=UL, -2=U, -1=UR
  switch (octant) {
    case 0:
      return { dx: 1, dy: 0 };
    case 1:
      return { dx: 1, dy: 1 };
    case 2:
      return { dx: 0, dy: 1 };
    case 3:
      return { dx: -1, dy: 1 };
    case 4:
    case -4:
      return { dx: -1, dy: 0 };
    case -3:
      return { dx: -1, dy: -1 };
    case -2:
      return { dx: 0, dy: -1 };
    case -1:
      return { dx: 1, dy: -1 };
    default:
      return { dx: 0, dy: 0 };
  }
}

export const VirtualJoystick: React.FC<VirtualJoystickProps> = ({
  onDirectionChange,
  className = '',
}) => {
  const baseRef = useRef<HTMLDivElement | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const lastDirRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const onDirRef = useRef(onDirectionChange);
  onDirRef.current = onDirectionChange;

  const [knob, setKnob] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const emitDir = useCallback((dx: number, dy: number) => {
    if (lastDirRef.current.dx !== dx || lastDirRef.current.dy !== dy) {
      lastDirRef.current = { dx, dy };
      onDirRef.current(dx, dy);
    }
  }, []);

  const resetStick = useCallback(() => {
    pointerIdRef.current = null;
    setActive(false);
    setKnob({ x: 0, y: 0 });
    emitDir(0, 0);
  }, [emitDir]);

  const updateFromClient = useCallback(
    (clientX: number, clientY: number) => {
      const el = baseRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let vx = clientX - cx;
      let vy = clientY - cy;
      const dist = Math.hypot(vx, vy);
      if (dist > MAX_RADIUS) {
        vx = (vx / dist) * MAX_RADIUS;
        vy = (vy / dist) * MAX_RADIUS;
      }
      setKnob({ x: vx, y: vy });
      const { dx, dy } = vectorToGridDir(vx, vy);
      emitDir(dx, dy);
    },
    [emitDir],
  );

  useEffect(() => {
    const onBlur = () => resetStick();
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('blur', onBlur);
      onDirRef.current(0, 0);
    };
  }, [resetStick]);

  const { dx, dy } = lastDirRef.current;

  return (
    <div
      ref={baseRef}
      role="application"
      aria-label="Controle direcional touch"
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (pointerIdRef.current !== null) return;
        pointerIdRef.current = e.pointerId;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore if capture not supported
        }
        setActive(true);
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (pointerIdRef.current !== e.pointerId) return;
        e.preventDefault();
        e.stopPropagation();
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        if (pointerIdRef.current !== e.pointerId) return;
        e.preventDefault();
        e.stopPropagation();
        resetStick();
      }}
      onPointerCancel={(e) => {
        if (pointerIdRef.current !== e.pointerId) return;
        e.stopPropagation();
        resetStick();
      }}
      onLostPointerCapture={(e) => {
        if (pointerIdRef.current !== e.pointerId) return;
        resetStick();
      }}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative w-[100px] h-[100px] sm:w-[110px] sm:h-[110px] rounded-full select-none touch-none flex items-center justify-center bg-[#181818]/65 border-2 ${
        active ? 'border-[#e8cf7d]/85 bg-[#1e1e1e]/78' : 'border-[#5c5c5c]/75'
      } shadow-[inset_0_0_14px_rgba(0,0,0,0.85),0_3px_12px_rgba(0,0,0,0.75)] transition-colors ${className}`}
    >
      {/* Anel interno de mira */}
      <div className="pointer-events-none absolute inset-[14px] rounded-full border border-[#ffffff]/12" />

      {/* Setas cardinais sutis estilo clássico */}
      <span
        className={`pointer-events-none absolute top-[5px] text-[9px] leading-none ${
          active && dy < 0 ? 'text-[#e8cf7d]' : 'text-[#9e9e9e]/75'
        }`}
      >
        ▲
      </span>
      <span
        className={`pointer-events-none absolute bottom-[5px] text-[9px] leading-none ${
          active && dy > 0 ? 'text-[#e8cf7d]' : 'text-[#9e9e9e]/75'
        }`}
      >
        ▼
      </span>
      <span
        className={`pointer-events-none absolute left-[6px] text-[9px] leading-none ${
          active && dx < 0 ? 'text-[#e8cf7d]' : 'text-[#9e9e9e]/75'
        }`}
      >
        ◀
      </span>
      <span
        className={`pointer-events-none absolute right-[6px] text-[9px] leading-none ${
          active && dx > 0 ? 'text-[#e8cf7d]' : 'text-[#9e9e9e]/75'
        }`}
      >
        ▶
      </span>

      {/* Botão analógico central móvel */}
      <div
        className={`pointer-events-none w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full flex items-center justify-center border-2 shadow-[inset_1px_1px_0_rgba(255,255,255,0.32),0_2px_6px_rgba(0,0,0,0.85)] ${
          active
            ? 'bg-gradient-to-b from-[#6e5a2b] to-[#3f3317] border-[#e8cf7d]'
            : 'bg-gradient-to-b from-[#5c5c5c] to-[#2e2e2e] border-[#8b8b8b]'
        }`}
        style={{
          transform: `translate3d(${knob.x}px, ${knob.y}px, 0)`,
          transition: active ? 'none' : 'transform 110ms ease-out',
        }}
      >
        <div
          className={`w-[12px] h-[12px] rounded-full border ${
            active ? 'bg-[#f5df96]/80 border-[#2d2107]' : 'bg-[#9a9a9a]/45 border-[#1a1a1a]'
          }`}
        />
      </div>
    </div>
  );
};
