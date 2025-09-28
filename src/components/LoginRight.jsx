// components/LoginRight.jsx
import { Link } from "react-router-dom";
import SocialLoginButtons from "./SocialLoginButtons";
import Divider from "./Divider";
import LoginForm from "./LoginForm";
import { useTheme } from "../context/ThemeContext";

export default function LoginRight() {
//   const { toggleTheme, theme } = useTheme();

  return (
    <div className="flex-1 flex justify-center items-center p-6">
      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl flex flex-col gap-5">
        <div className="flex justify-between items-center text-sm">
          <p>
            Not a member?{" "}
            <Link className="text-indigo-500 underline font-medium" to="/register">
              Register
            </Link>
          </p>
          {/* <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded-md border dark:border-gray-700 text-xs"
          >
            {theme === "light" ? "Dark Mode 🌙" : "Light Mode ☀️"}
          </button> */}
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium mb-4">
          Log In to Your Account
        </h1>

        <SocialLoginButtons />
        <Divider />
        <LoginForm />
      </div>
    </div>
  );
}
