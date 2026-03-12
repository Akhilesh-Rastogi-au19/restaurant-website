import React from "react";

function About() {
  return (
    <div id="about" className="flex flex-col items-center gap-10 px-10 py-16 bg-gray-50 md:flex-row">
      <img
        src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
        className="w-full rounded-lg md:w-1/2"
      />

      <div>
        <h2 className="mb-4 text-4xl font-bold">About Our Restaurant</h2>

        <p className="text-gray-600">
          We serve the best quality food made with fresh ingredients.
          Our chefs prepare delicious dishes that make your day special.
        </p>
      </div>
    </div>
  );
}

export default About;