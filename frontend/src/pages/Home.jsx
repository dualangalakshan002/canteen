// src/pages/Home.js

import Navbar from "../Components/Navebar";

export default function Home() {
  return (
    <>
    <Navbar />
    <div className="p-10 text-center bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-bold mb-6 text-blue-700">Welcome to UniCanteen</h2>
      <p className="text-lg text-gray-700 mb-6">
        Order your favorite meals easily from the campus canteen.
      </p>

      {/* Use the public folder path directly */}
      <img
        src="/assets/react.svg"
        alt="Canteen"
        className="mx-auto rounded-2xl shadow-lg w-96"
      />
    </div>
    </>
  );
}
