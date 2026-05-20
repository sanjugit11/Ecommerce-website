import React from "react";

const About = () => {
  return (
    <>
      <section className="pt-10 overflow-hidden bg-gray-50 md:pt-0 sm:pt-16 2xl:pt-16">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid items-center grid-cols-1 md:grid-cols-2">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl font-bold leading-tight text-black sm:text-4xl lg:text-5xl">
                Welcome to
                <br className="block sm:hidden" />
                EBRAND
              </h2>

              <p className="max-w-lg mt-3 text-xl leading-relaxed text-gray-600 md:mt-8">
                EBRAND is a trusted online electronics store built for people
                who want premium quality products at affordable prices. From
                the latest gadgets to everyday tech essentials, we bring you
                the best deals without compromising on quality.
              </p>

              <p className="max-w-lg mt-4 text-xl leading-relaxed text-gray-600">
                Our mission is simple — make technology accessible to everyone
                with fast delivery, genuine products, secure shopping, and
                excellent customer support. Thousands of customers trust
                EBRAND for reliable electronics and unbeatable online prices.
              </p>

              <p className="mt-4 text-xl text-gray-600 md:mt-8">
                <span className="relative inline-block">
                  <span className="absolute inline-block w-full bottom-0.5 h-2 bg-yellow-300" />
                  <span className="relative">
                    {" "}
                    Smart Electronics. Better Prices.{" "}
                  </span>
                </span>
                <br className="block sm:hidden" />
                Shop now with{" "}
                <a
                  href="#"
                  title="EBRAND"
                  className="transition-all duration-200 text-sky-500 hover:text-sky-600 hover:underline"
                >
                  EBRAND
                </a>
              </p>
            </div>

            {/* Right Image */}
            <div className="relative">
              <img
                className="absolute inset-x-0 bottom-0 -mb-48 -translate-x-1/2 left-1/2"
                src="https://cdn.rareblocks.xyz/collection/celebration/images/team/1/blob-shape.svg"
                alt=""
              />

              <img
                className="relative w-full xl:max-w-lg xl:mx-auto 2xl:origin-bottom 2xl:scale-110"
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
                alt="EBRAND Electronics"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;