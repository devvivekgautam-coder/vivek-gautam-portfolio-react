import { useEffect } from "react";

export default function Particles() {
  useEffect(() => {
    const colors = ["#ffd700", "#8b5cf6", "#6366f1", "#ec4899", "rgba(255,255,255,.8)"];

    function spawnParticle() {
      const p = document.createElement("div");
      p.className = "particle";
      const size = Math.random() * 3 + 1;
      const duration = Math.random() * 16 + 9;
      const delay = Math.random() * 4;
      p.style.cssText = `
        width:${size}px;
        height:${size}px;
        left:${Math.random() * 100}vw;
        bottom:-10px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        opacity:${Math.random() * 0.7 + 0.2};
        animation-duration:${duration}s;
        animation-delay:${delay}s;
      `;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), (duration + delay) * 1200);
    }

    const interval = setInterval(spawnParticle, 700);
    for (let i = 0; i < 8; i++) setTimeout(spawnParticle, i * 250);

    return () => clearInterval(interval);
  }, []);

  return null;
}
