import React from "react";

const Gallery = () => {
  return (
    <section id="gallery" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">
            Gallery
          </p>

          <h2 className="mb-4 text-4xl font-bold text-stone-900 md:text-5xl">
            A Glimpse Into Brew Haven
          </h2>

          <p className="mx-auto max-w-2xl text-stone-600">
            From handcrafted beverages to warm interiors, every detail is
            designed to create a memorable coffee experience.
          </p>
        </div>

        {/* Gallery Layout */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Large Image */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/gallery.webp"
                alt="Coffee Shop"
                className="h-150 w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Side Images */}
          <div className="grid gap-6">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/gallery2.jpeg"
                alt="Coffee"
                className="h-71.75 w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/gallery3.jpg"
                alt="Latte Art"
                className="h-71.75 w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="/images/gallery4.jpg"
              alt="Coffee Beans"
              className="h-80 w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="/images/gallery5.jpg"
              alt="Espresso"
              className="h-80 w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="/images/gallery6.jpg"
              alt="Cafe Interior"
              className="h-80 w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;