// components/SocialLoginButtons.jsx
import { FaGoogle } from "react-icons/fa";
import { AiFillApple } from "react-icons/ai";

export default function SocialLoginButtons() {
  return (
    <div className="flex gap-2">
      <button className="btn btn-primary h-12 flex-1 flex items-center gap-3 justify-evenly">
        <FaGoogle />
        <span className="hidden sm:inline">Log in with Google</span>
      </button>
      <button className="btn bg-gray-500 text-2xl hover w-12 h-12 flex items-center justify-center">
        <AiFillApple />
      </button>
    </div>
  );
}
