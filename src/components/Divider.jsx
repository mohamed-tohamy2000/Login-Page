// components/Divider.jsx
import { motion as Motion } from "motion/react";

export default function Divider() {
  return (
    <Motion.div
      initial={{ opacity: 0, scaleX: 0.92 }}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={{ delay: 0.42, duration: 0.4 }}
      className="my-5 flex items-center gap-3"
    >
      <hr className="flex-1 border-slate-200 dark:border-white/10" />
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">OR</span>
      <hr className="flex-1 border-slate-200 dark:border-white/10" />
    </Motion.div>
  );
}
