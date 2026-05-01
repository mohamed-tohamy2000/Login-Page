// components/SocialLoginButtons.jsx
import { motion as Motion } from "motion/react";
import { FaGoogle } from "react-icons/fa";
import { AiFillApple } from "react-icons/ai";

export default function SocialLoginButtons() {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.34, duration: 0.45 }}
      className="flex gap-3"
    >
      <Motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        type="button"
        className="flex h-12 flex-1 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
      >
        <FaGoogle />
        <span className="hidden sm:inline">Log in with Google</span>
      </Motion.button>
      <Motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        type="button"
        aria-label="Log in with Apple"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-2xl text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
      >
        <AiFillApple />
      </Motion.button>
    </Motion.div>
  );
}
