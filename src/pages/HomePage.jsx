import { useNavigate } from "react-router-dom";
import { userInfo } from "../store";

export default function HomePage() {
  const navigate = useNavigate();
  const {value} = userInfo()
  
  

  const logout = () => {
    sessionStorage.clear();
    navigate("/login");
  };
  return (
    <div className="text-4xl gap-3 flex justify-center items-center">
      <h1>welcome {value.username} to Home Page </h1>
      <button className="btn btn-error" onClick={logout}>
        Logout
      </button>
    </div>
  );
}
