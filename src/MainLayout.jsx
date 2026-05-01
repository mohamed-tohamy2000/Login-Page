import { Outlet, useNavigate } from "react-router-dom";
import SideMenu from "./components/SideMenu";
import { useEffect } from "react";
import axios from "axios";
import { userInfo } from "./store";


export default function MainLayout() {
  const navigate = useNavigate();
  const {setUserInfo} = userInfo()

  useEffect(() => {
    let jwt = sessionStorage.getItem("jwt");
    if (!jwt) {
      navigate("/login");
    } else {
      let domain = "http://82.112.241.233:1993";
      let endpoint = "/api/users/me";
      let url = domain + endpoint;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        })
        .then((res) => {
          setUserInfo(res.data);
          
        })
        .catch(() => {
          sessionStorage.clear();
          navigate("/login");
        });
    }
  }, [navigate, setUserInfo]);
  return (
    <div className="w-full h-full flex">
        <SideMenu/>
       <div className=" grow h-full bg-amber-300" >
        <Outlet/>
       </div>
        </div>
  )
}
