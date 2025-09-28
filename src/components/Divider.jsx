// components/Divider.jsx
export default function Divider() {
  return (
    <div className="flex items-center gap-2">
      <hr className="flex w-1/4 border-gray-400 dark:border-gray-600" />
      <span className="text-gray-500 dark:text-gray-400 text-sm">OR</span>
      <hr className="flex-grow border-gray-400 dark:border-gray-600" />
    </div>
  );
}
