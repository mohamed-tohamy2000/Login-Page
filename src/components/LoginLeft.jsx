// components/LoginLeft.jsx
import logo from "../assets/imges/logo-2-light.png";
import bg from "../assets/imges/login-bg-6.jpg";

export default function LoginLeft() {
  return (
    <div className="relative w-full h-52 md:h-full md:w-1/3">
      <div
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="w-full h-full"
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col gap-6 p-6 md:p-12">
          <img className="h-9 w-24" src={logo} alt="Logo" />
          <h2 className="text-2xl md:text-4xl font-medium leading-snug text-white">
            <span className="font-semibold">Welcome,</span> We are glad to see you again!
          </h2>
        </div>
      </div>
    </div>
  );
}
