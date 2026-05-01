import { motion as Motion } from "motion/react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function RegisterForm() {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    username: Yup.string().min(3, "Username must be at least 3 characters").required("Username is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required("Confirm your password"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    const url = "http://82.112.241.233:1993/api/auth/local/register";
    const data = {
      username: values.username,
      email: values.email,
      password: values.password,
    };

    try {
      const res = await axios.post(url, data);
      toast.success("Account created successfully");
      sessionStorage.setItem("jwt", res.data.jwt);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.error?.message || "Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{ username: "", email: "", password: "", confirmPassword: "" }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="flex flex-col gap-4">
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="space-y-2"
          >
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Username</label>
            <Field
              name="username"
              placeholder="Enter Your Username"
              className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-white/10 dark:text-white dark:focus:border-cyan-300 dark:focus:ring-cyan-300/10"
            />
            <ErrorMessage name="username" component="p" className="text-sm font-medium text-rose-500" />
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.4 }}
            className="space-y-2"
          >
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Email Address</label>
            <Field
              name="email"
              placeholder="Enter Your Email"
              className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-white/10 dark:text-white dark:focus:border-cyan-300 dark:focus:ring-cyan-300/10"
            />
            <ErrorMessage name="email" component="p" className="text-sm font-medium text-rose-500" />
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.66, duration: 0.4 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Password</label>
              <Field
                type="password"
                name="password"
                placeholder="Enter Password"
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-white/10 dark:text-white dark:focus:border-cyan-300 dark:focus:ring-cyan-300/10"
              />
              <ErrorMessage name="password" component="p" className="text-sm font-medium text-rose-500" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Confirm</label>
              <Field
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-white/10 dark:text-white dark:focus:border-cyan-300 dark:focus:ring-cyan-300/10"
              />
              <ErrorMessage name="confirmPassword" component="p" className="text-sm font-medium text-rose-500" />
            </div>
          </Motion.div>

          <Motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ delay: 0.74, duration: 0.4 }}
            type="submit"
            disabled={isSubmitting}
            className="mt-2 h-12 w-full rounded-2xl bg-indigo-600 px-6 font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-cyan-400 dark:text-slate-950 dark:shadow-cyan-400/20 dark:hover:bg-cyan-300 sm:w-44"
          >
            {isSubmitting ? "Creating..." : "Create account"}
          </Motion.button>
        </Form>
      )}
    </Formik>
  );
}
