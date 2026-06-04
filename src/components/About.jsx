import React from "react";

const About = () => {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        
        {/* Image */}
        <div className="overflow-hidden rounded-3xl">
          <img
            src="/images/about.jpg"
            alt="Coffee Shop Interior"
            className="h-full w-full object-cover transition duration-700 hover:scale-105"
          />
        </div>

        {/* Content */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">
            Our Story
          </p>

          <h2 className="mb-6 text-4xl font-bold text-stone-900 md:text-5xl">
            Built Around Great Coffee
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-stone-600">
            Brew Haven was created with a simple goal: to serve exceptional
            coffee in a warm and welcoming environment. We believe every cup
            should be crafted with care, using quality ingredients and
            attention to detail.
          </p>

          <p className="mb-8 text-lg leading-relaxed text-stone-600">
            As a growing coffee startup, we're focused on creating meaningful
            experiences, bringing people together, and building a community
            around great coffee, fresh food, and genuine hospitality.
          </p>

          {/* Values */}
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <h3 className="mb-2 text-xl font-semibold text-stone-900">
                Quality
              </h3>
              <p className="text-sm text-stone-600">
                Carefully selected beans and handcrafted beverages.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold text-stone-900">
                Community
              </h3>
              <p className="text-sm text-stone-600">
                A welcoming space to connect, work, and relax.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold text-stone-900">
                Passion
              </h3>
              <p className="text-sm text-stone-600">
                Dedicated to delivering an unforgettable coffee experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;