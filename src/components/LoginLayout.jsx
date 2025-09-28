// components/LoginLayout.jsx
export default function LoginLayout({ left, right }) {
  return (
    <div className="w-full h-dvh flex flex-col md:flex-row transition-colors bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {left}
      {right}
    </div>
  );
}
