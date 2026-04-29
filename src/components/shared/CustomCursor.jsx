import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    // Ignore on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power2.out',
      });
      gsap.to(glowRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: 'power3.out',
      });
    };

    const onMouseDown = () => {
      gsap.to(cursorRef.current, { scale: 0.8, duration: 0.1 });
    };

    const onMouseUp = () => {
      gsap.to(cursorRef.current, { scale: 1, duration: 0.1 });
    };

    const onMouseEnter = (e) => {
      if (e.target.closest('button, a, input, select, .interactive')) {
        gsap.to(cursorRef.current, { 
          scale: 2.5, 
          background: 'transparent', 
          border: '1px solid #7c3aed', 
          duration: 0.2 
        });
        gsap.to(glowRef.current, { scale: 1.5, opacity: 0.8, duration: 0.3 });
      }
    };

    const onMouseLeave = (e) => {
      if (e.target.closest('button, a, input, select, .interactive')) {
        gsap.to(cursorRef.current, { 
          scale: 1, 
          background: '#7c3aed', 
          border: 'none', 
          duration: 0.2 
        });
        gsap.to(glowRef.current, { scale: 1, opacity: 0.5, duration: 0.3 });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseover', onMouseEnter);
    document.addEventListener('mouseout', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', onMouseEnter);
      document.removeEventListener('mouseout', onMouseLeave);
    };
  }, []);

  if (window.matchMedia('(pointer: coarse)').matches) return null;

  return (
    <>
      {/* Cursor-reactive glow orb */}
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          top: -150,
          left: -150,
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 60%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          mixBlendMode: 'multiply',
          transform: 'translate(-50%, -50%)',
        }}
      />
      {/* Magnetic Core Cursor */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: -8,
          left: -8,
          width: 16,
          height: 16,
          background: '#7c3aed',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 10px rgba(124,58,237,0.5)',
        }}
      />
    </>
  );
};

export default CustomCursor;
