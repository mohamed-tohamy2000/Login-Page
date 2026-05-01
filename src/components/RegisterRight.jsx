import { motion as Motion } from "motion/react";
import { Link } from "react-router-dom";
import Divider from "./Divider";
import RegisterForm from "./RegisterForm";
import SocialLoginButtons from "./SocialLoginButtons";

export default function RegisterRight() {
  return (
    <section className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8 md:py-12">
      <Motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-black/30 sm:p-8 md:max-w-lg"
      >
        <div className="mb-8 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
          <p className="leading-6">
            Already have an account?{" "}
            <Link
              className="font-semibold text-indigo-600 underline-offset-4 transition hover:text-indigo-500 hover:underline dark:text-cyan-300"
              to="/login"
            >
              Log in
            </Link>
          </p>
        </div>

        <Motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.5 }}
          className="mb-6 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
        >
          Create Your Account
        </Motion.h1>

        <SocialLoginButtons />
        <Divider />
        <RegisterForm />
      </Motion.div>
    </section>
  );
}
