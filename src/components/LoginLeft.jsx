// components/LoginLeft.jsx
import { motion as Motion } from "motion/react";
import logo from "../assets/imges/logo-2-light.png";
import bg from "../assets/imges/login-bg-6.jpg";

export default function LoginLeft({
  eyebrow = "Secure access",
  title = (
    <>
      <span className="font-semibold">Welcome,</span> We are glad to see you again!
    </>
  ),
}) {
  return (
    <Motion.aside
      initial={{ opacity: 0, x: -28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-64 w-full overflow-hidden md:h-auto md:min-h-dvh md:w-[42%] lg:w-[38%]"
    >
      <Motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="h-full w-full"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-950/55 to-indigo-950/50" />
        <Motion.div
          aria-hidden="true"
          animate={{ y: [0, -12, 0], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-8 h-24 w-24 rounded-full border border-white/25"
        />
        <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-12">
          <Motion.img
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.55 }}
            className="h-9 w-24 object-contain"
            src={logo}
            alt="Logo"
          />
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.65, ease: "easeOut" }}
            className="max-w-md"
          >
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-cyan-100/80">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-medium leading-tight text-white md:text-5xl">
              {title}
            </h2>
          </Motion.div>
        </div>
      </Motion.div>
    </Motion.aside>
  );
}
