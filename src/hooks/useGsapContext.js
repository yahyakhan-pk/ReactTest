// // src/hooks/useGsapContext.js
// import { useLayoutEffect } from 'react';
// import gsap from 'gsap';

// export const useGsapContext = (func, scope) => {
//   useLayoutEffect(() => {
//     const ctx = gsap.context(func, scope);
//     return () => ctx.revert(); // Auto-cleanup on unmount
//   }, [func, scope]);
// };

// src/hooks/useGsapContext.js
import { useLayoutEffect } from 'react';
import gsap from 'gsap';

export const useGsapContext = (func, scope) => {
  useLayoutEffect(() => {
    if (!scope?.current) return;

    const ctx = gsap.context(() => {
      func();
    }, scope);

    return () => ctx.revert();
    // ⚠️ func ko dependency se hata diya
  }, [scope]);
};
