import { useEffect, useRef } from 'react';

function HeroDotGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // The canvas follows a smoothly eased pointer and cleans up its resize/listeners on unmount.
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const spacing = 32;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');

    let width = 0;
    let height = 0;
    let animationFrame;
    let resizeFrame;
    const startTime = performance.now();

    const pointer = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
    };

    const resize = () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);

      resizeFrame = window.requestAnimationFrame(() => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        resizeFrame = 0;
      });
    };

    const handlePointerMove = (event) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
    };

    const handlePointerLeave = () => {
      pointer.targetX = -1000;
      pointer.targetY = -1000;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        return;
      }

      if (!reducedMotion.matches && !animationFrame) {
        draw(performance.now());
      }
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);

      const elapsed = (now - startTime) / 1000;
      const wavePhase = (elapsed / 7) * Math.PI * 2;

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const wave = reducedMotion.matches
            ? 0
            : Math.sin((x + y) / 180 - wavePhase);

          let opacity = 0.18 + wave * 0.045;
          let radius = 1.15 + wave * 0.12;

          if (!reducedMotion.matches && finePointer.matches) {
            const distance = Math.hypot(x - pointer.x, y - pointer.y);
            const influence = Math.exp(
              -(distance * distance) / (2 * 85 * 85)
            );

            opacity += influence * 0.075;
            radius += influence * 0.22;
          }

          const edgeX = Math.min(x, width - x) / (width * 0.25);
          const edgeY = Math.min(y, height - y) / (height * 0.3);
          const edgeFade = Math.min(1, edgeX, edgeY);

          opacity *= Math.max(0, edgeFade);

          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.5, radius), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(196, 168, 107, ${opacity})`;
          ctx.fill();
        }
      }

      if (!reducedMotion.matches) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    resize();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    draw(performance.now());

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.cancelAnimationFrame(resizeFrame);
    };
  }, []);

  return <canvas ref={canvasRef} className="site-dot-grid" aria-hidden="true" />;
}

export default HeroDotGrid;
