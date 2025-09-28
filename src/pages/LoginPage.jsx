// pages/LoginPage.jsx
import LoginLayout from "../components/LoginLayout";
import LoginLeft from "../components/LoginLeft";
import LoginRight from "../components/LoginRight";

export default function LoginPage() {
  return <LoginLayout left={<LoginLeft />} right={<LoginRight />} />;
}
