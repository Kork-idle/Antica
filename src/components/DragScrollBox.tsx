import React, { useRef } from 'react';

interface DragScrollBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface TouchScrollState {
  startY: number;
  lastY: number;
  startScrollTop: number;
  lastKnownScrollTop: number;
  nativeEngaged: boolean;
  jsEngaged: boolean;
}

function assignRef<T>(ref: React.ForwardedRef<T> | undefined, value: T | null) {
  if (!ref) return;
  if (typeof ref === 'function') ref(value);
  else ref.current = value;
}

/**
 * Scrollable container that supports BOTH:
 * - Touch vertical swipe (native touch-action: pan-y + JS touchmove fallback for nested buttons/iframes)
 * - Mouse click-and-drag scrolling on desktop/laptop without breaking normal clicks or inputs.
 */
export const DragScrollBox = React.forwardRef<HTMLDivElement, DragScrollBoxProps>(
  ({ children, className = '', style, onPointerDown, onTouchStart, onTouchMove, onTouchEnd, onTouchCancel, ...rest }, forwardedRef) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const touchStateRef = useRef<TouchScrollState | null>(null);

    const isInteractiveInput = (target: HTMLElement | null) =>
      Boolean(target?.closest('input, textarea, select, option, [data-no-drag-scroll="true"]'));

    const ownedByInnerScrollBox = (el: HTMLDivElement, target: HTMLElement | null) => {
      const closestBox = target?.closest('.touch-scroll-panel') as HTMLElement | null;
      return Boolean(closestBox && closestBox !== el && closestBox.scrollHeight > closestBox.clientHeight + 1);
    };

    const suppressNextClick = (el: HTMLDivElement) => {
      const blocker = (clickEv: MouseEvent) => {
        clickEv.preventDefault();
        clickEv.stopPropagation();
      };
      el.addEventListener('click', blocker, { capture: true, once: true });
      window.setTimeout(() => {
        el.removeEventListener('click', blocker, { capture: true });
      }, 100);
    };

    const handlePointerDown = (ev: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(ev);

      if (ev.pointerType !== 'mouse' || ev.button !== 0) return;

      const el = containerRef.current;
      const target = ev.target as HTMLElement | null;
      if (!el || isInteractiveInput(target) || ownedByInnerScrollBox(el, target)) return;
      if (el.scrollHeight <= el.clientHeight + 1) return;

      const startY = ev.clientY;
      const startScrollTop = el.scrollTop;
      let moved = false;

      const onMove = (moveEv: PointerEvent) => {
        const dy = moveEv.clientY - startY;
        if (!moved && Math.abs(dy) > 4) {
          moved = true;
        }
        if (moved) {
          el.scrollTop = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, startScrollTop - dy));
        }
      };

      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        if (moved) {
          suppressNextClick(el);
        }
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    };

    const handleTouchStart = (ev: React.TouchEvent<HTMLDivElement>) => {
      onTouchStart?.(ev);

      if (ev.touches.length !== 1) {
        touchStateRef.current = null;
        return;
      }

      const el = containerRef.current;
      const target = ev.target as HTMLElement | null;
      if (!el || isInteractiveInput(target) || ownedByInnerScrollBox(el, target)) {
        touchStateRef.current = null;
        return;
      }
      if (el.scrollHeight <= el.clientHeight + 1) {
        touchStateRef.current = null;
        return;
      }

      const y = ev.touches[0].clientY;
      touchStateRef.current = {
        startY: y,
        lastY: y,
        startScrollTop: el.scrollTop,
        lastKnownScrollTop: el.scrollTop,
        nativeEngaged: false,
        jsEngaged: false,
      };
    };

    const handleTouchMove = (ev: React.TouchEvent<HTMLDivElement>) => {
      onTouchMove?.(ev);

      const st = touchStateRef.current;
      const el = containerRef.current;
      if (!st || !el || ev.touches.length !== 1) return;

      const y = ev.touches[0].clientY;
      const dyTotal = y - st.startY;
      const dyStep = y - st.lastY;
      st.lastY = y;

      if (st.nativeEngaged) return;

      if (!st.jsEngaged) {
        if (Math.abs(el.scrollTop - st.lastKnownScrollTop) >= 1) {
          st.nativeEngaged = true;
          return;
        }
        if (Math.abs(dyTotal) > 6) {
          const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
          const canScrollDown = dyTotal < 0 && el.scrollTop < maxScroll - 1;
          const canScrollUp = dyTotal > 0 && el.scrollTop > 1;
          if (canScrollDown || canScrollUp) {
            st.jsEngaged = true;
            el.scrollTop = Math.max(0, Math.min(maxScroll, st.startScrollTop - dyTotal));
            st.lastKnownScrollTop = el.scrollTop;
          }
        }
        return;
      }

      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      el.scrollTop = Math.max(0, Math.min(maxScroll, el.scrollTop - dyStep));
      st.lastKnownScrollTop = el.scrollTop;
    };

    const finishTouch = () => {
      const st = touchStateRef.current;
      const el = containerRef.current;
      touchStateRef.current = null;
      if (st?.jsEngaged && el) {
        suppressNextClick(el);
      }
    };

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          assignRef(forwardedRef, node);
        }}
        onPointerDown={handlePointerDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={(ev) => {
          onTouchEnd?.(ev);
          finishTouch();
        }}
        onTouchCancel={(ev) => {
          onTouchCancel?.(ev);
          finishTouch();
        }}
        style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y', ...style }}
        className={`touch-scroll-panel ${className}`}
        {...rest}
      >
        {children}
      </div>
    );
  },
);

DragScrollBox.displayName = 'DragScrollBox';
