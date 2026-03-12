import React from "react";

const foods = [
  {
    name: "Burger",
    price: "$8",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    name: "Pizza",
    price: "$12",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800",
  },
  {
    name: "Pasta",
    price: "$10",
    img: "https://images.unsplash.com/photo-1525755662778-989d0524087e",
  },
];

function Menu() {
  return (
    <div id="menu" className="py-16 text-center bg-white">
      <h2 className="mb-10 text-4xl font-bold">Our Menu</h2>

      <div className="grid gap-8 px-10 md:grid-cols-3">
        {foods.map((food, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg">
            <img
              src={food.img}
              className="object-cover w-full h-56 rounded-t-lg"
            />

            <div className="p-6">
              <h3 className="text-xl font-bold">{food.name}</h3>
              <p className="font-semibold text-yellow-500">{food.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;