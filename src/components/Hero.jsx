import React from "react";

function Hero() {
  return (
    <div
      className=" h-[90vh] bg-cover bg-center flex items-center justify-center text-white"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1504674900247-0877df9cc836)",
      }}
    >
      <div className="p-10 text-center rounded-lg bg-black/50">
        <h1 className="mb-4 text-5xl font-bold">Delicious Food</h1>
        <p className="mb-6 text-lg">Taste the best food in town</p>

        <button className="px-6 py-3 font-semibold text-black bg-yellow-400 rounded hover:bg-yellow-500">
          Order Now
        </button>
      </div>
    </div>
  );
}

export default Hero;