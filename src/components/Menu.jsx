import React from "react";

const items = [
  {
    name: "Espresso",
    price: "₹120",
    description: "A bold and concentrated shot of pure coffee.",
    image:
      "/images/espresso.jpg",
  },
  {
    name: "Cappuccino",
    price: "₹180",
    description: "Rich espresso topped with silky steamed milk foam.",
    image:
      "/images/cappuccino.jpg",
  },
  {
    name: "Cafe Latte",
    price: "₹220",
    description: "Smooth espresso blended with creamy steamed milk.",
    image:
      "/images/latte.jpg",
  },
  {
    name: "Americano",
    price: "₹160",
    description: "Espresso diluted with hot water for a balanced taste.",
    image:
      "/images/americano.jpg",
  },
  {
    name: "Mocha",
    price: "₹260",
    description: "The perfect combination of coffee and chocolate.",
    image:
      "/images/mocha.jpg",
  },
  {
    name: "Cold Coffee",
    price: "₹220",
    description: "Chilled coffee blended to refreshing perfection.",
    image:
      "/images/coldcoffee.jpeg",
  },
  {
    name: "Cold Brew",
    price: "₹280",
    description: "Slow-steeped coffee with a naturally smooth finish.",
    image:
      "/images/brew.jpg",
  },
  {
    name: "Caramel Frappe",
    price: "₹320",
    description: "A creamy iced blend finished with caramel drizzle.",
    image:
      "/images/frappe.jpg",
  },
  {
    name: "Filter Coffee",
    price: "₹140",
    description: "Traditional South Indian coffee with authentic flavor.",
    image:
      "/images/filtercoffee.jpg",
  },
  {
    name: "Masala Chai",
    price: "₹90",
    description: "Indian tea infused with aromatic spices.",
    image:
      "/images/chai.jpg",
  },
  {
    name: "Chocolate Brownie",
    price: "₹180",
    description: "Rich, fudgy brownie baked fresh every day.",
    image:
      "/images/brownie.jpg",
  },
  {
    name: "Blueberry Muffin",
    price: "₹160",
    description: "Soft muffin filled with juicy blueberries.",
    image:
      "/images/muffin.jpg",
  },
];

const Menu = () => {
  return (
    <section
      id="menu"
      className="bg-linear-to-b from-stone-50 to-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">
            Signature Selection
          </p>

          <h2 className="mb-4 text-4xl font-bold text-stone-900 md:text-5xl">
            Crafted With Passion
          </h2>

          <p className="mx-auto max-w-2xl text-stone-600">
            Discover our carefully curated collection of specialty coffees,
            handcrafted beverages, and freshly prepared café favorites.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.name}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-stone-900">
                    {item.name}
                  </h3>

                  <span className="font-semibold text-amber-700">
                    {item.price}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-stone-500">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;