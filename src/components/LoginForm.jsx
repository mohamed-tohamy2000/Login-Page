// components/LoginForm.jsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function LoginForm() {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    email: Yup.string().email().required(),
    password: Yup.string().required(),
  });

  const handleSubmit = (values) => {
    let url = "http://82.112.241.233:1993/api/auth/local";
    let data = {
      identifier: values.email,
      password: values.password,
    };
    axios
      .post(url, data)
      .then((res) => {
        toast.success("Success Login ");
        sessionStorage.setItem("jwt", res.data.jwt);
        navigate("/");
      })
      .catch((err) => {
        toast.error(err.response.data.error.message);
      });
  };

  return (
    <Formik initialValues={{ email: "", password: "" }} validationSchema={validationSchema} onSubmit={handleSubmit}>
      <Form className="flex flex-col gap-4">
        <label className="text-sm font-medium">Email Address</label>
        <Field name="email" placeholder="Enter Your Email" className="input w-full" />
        <ErrorMessage name="email" component="p" className="text-red-500 text-sm" />

        <div className="flex justify-between items-center">
          <label className="text-sm font-medium">Password</label>
          <Link className="underline text-blue-500 text-sm">Forgot Password?</Link>
        </div>
        <Field type="password" name="password" placeholder="Enter Password" className="input w-full" />
        <ErrorMessage name="password" component="p" className="text-red-500 text-sm" />

        <button type="submit" className="btn btn-primary w-1/3">
          Log in
        </button>
      </Form>
    </Formik>
  );
}
