import { motion, useReducedMotion } from 'framer-motion';

export default function Background() {
  const still = useReducedMotion();
  return (
    <div className="bg" aria-hidden="true">
      {!still && <video src="/bg.mp4" autoPlay muted loop playsInline />}
      {['#c4b5fd', '#93c5fd', '#f9a8d4'].map((color, i) => (
        <motion.span key={color} className="orb"
          style={{ background: color, left: `${i * 35}%`, top: `${(i % 2) * 50}%` }}
          animate={{ x: [0, 80, -60, 0], y: [0, -60, 40, 0] }}
          transition={{ duration: 14 + i * 4, repeat: Infinity }} />
      ))}
    </div>
  );
}