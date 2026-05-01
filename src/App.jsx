import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import { Toaster } from "react-hot-toast";
import HomePage from "./pages/HomePage";
import MainLayout from "./MainLayout";
import { Loader } from "./store";
import RegisterPage from "./pages/RegisterPage";




export default function App() {
  const {index} = Loader()
  
  return (
    <div className="w-full h-dvh bg-gray-950 text-white">
      <Toaster />
      {index && <Loader/>}
      
      <BrowserRouter>
      {/* Nested Routes */}
        <Routes>
          <Route path="/" element={<MainLayout/>} >
            <Route index element={<HomePage />} />
          </Route>

          {/* static Route */}
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="*" element={<h1> Error 404 || Page Not Found</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
