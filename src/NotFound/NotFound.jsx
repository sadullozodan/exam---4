import { ScrollToTop } from "../ScrollTop/ScrollTop";

export default function NotFound() {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-green-400 to-blue-500">
      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl text-center shadow-xl">
        <h1 className="text-[100px] font-extrabold text-white">404</h1>

        <p className="text-white text-xl mt-2">
          Oops! Page not found
        </p>

        <p className="text-white/80 mt-2">
          The page you’re looking for doesn’t exist or was moved.
        </p>

        <button
          onClick={() => window.location.href = "/"}
          className="mt-6 px-6 py-3 bg-white text-black rounded-xl hover:bg-gray-200 transition"
        >
          Back to Home
        </button>
      </div>
      <ScrollToTop/>
    </div>
  );
}