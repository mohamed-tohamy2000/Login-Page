import LoginLayout from "../components/LoginLayout";
import LoginLeft from "../components/LoginLeft";
import RegisterRight from "../components/RegisterRight";

export default function RegisterPage() {
  return (
    <LoginLayout
      left={
        <LoginLeft
          eyebrow="Start your journey"
          title={
            <>
              <span className="font-semibold">Create</span> your account and get started today.
            </>
          }
        />
      }
      right={<RegisterRight />}
    />
  );
}
