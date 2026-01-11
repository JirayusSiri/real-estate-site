// (() => {
//     const panels = document.querySelectorAll(".panel");

//     window.addEventListener("scroll", () => {
//         const viewportHeight = window.innerHeight;

//         panels.forEach((panel) => {
//             const img = panel.querySelector("img");
//             if (!img) return;

//             const rect = panel.getBoundingClientRect();

//             const progress =
//                 (rect.top + rect.height / 2 - viewportHeight / 2) /
//                 viewportHeight;

//             const clamped = Math.max(-1, Math.min(1, progress));

//             const scale = 1.05 + Math.abs(clamped) * 0.08;
//             const translateY = clamped * 40;

//             img.style.transform = `translateY(${translateY}px) scale(${scale})`;
//         });
//     });
// })();

(() => {})();
