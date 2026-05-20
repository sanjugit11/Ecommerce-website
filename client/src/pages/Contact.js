import React from "react";

const Contact = () => {
  return (
    <>
      <section className="bg-blue-50 dark:bg-slate-800" id="contact">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          {/* Heading */}
          <div className="mb-4">
            <div className="mb-6 max-w-3xl text-center sm:text-center md:mx-auto md:mb-12">
              <p className="text-base font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-200">
                Contact Us
              </p>

              <h2 className="font-heading mb-4 font-bold tracking-tight text-gray-900 dark:text-white text-3xl sm:text-5xl">
                Get in Touch with EBRAND
              </h2>

              <p className="mx-auto mt-4 max-w-3xl text-xl text-gray-600 dark:text-slate-400">
                We are here to help you with the best electronic products,
                support, and order assistance across India.
              </p>
            </div>
          </div>

          <div className="flex items-stretch justify-center">
            <div className="grid md:grid-cols-2 gap-10">
              {/* Left Side */}
              <div className="h-full pr-6">
                <p className="mt-3 mb-12 text-lg text-gray-600 dark:text-slate-400">
                  At EBRAND, customer satisfaction is our top priority. Whether
                  you have questions about products, orders, delivery, or
                  support, our team is always ready to assist you with quick and
                  reliable service.
                </p>

                <ul className="mb-6 md:mb-0">
                  {/* Address */}
                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-900 text-gray-50">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6"
                      >
                        <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                        <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"></path>
                      </svg>
                    </div>

                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium leading-6 text-gray-900 dark:text-white">
                        Office Address
                      </h3>

                      <p className="text-gray-600 dark:text-slate-400">
                        EBRAND Electronics Pvt. Ltd.
                      </p>

                      <p className="text-gray-600 dark:text-slate-400">
                        Connaught Place, New Delhi, India
                      </p>
                    </div>
                  </li>

                  {/* Contact */}
                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-900 text-gray-50">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6"
                      >
                        <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"></path>
                        <path d="M15 7a2 2 0 0 1 2 2" />
                        <path d="M15 3a6 6 0 0 1 6 6" />
                      </svg>
                    </div>

                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium leading-6 text-gray-900 dark:text-white">
                        Contact Details
                      </h3>

                      <p className="text-gray-600 dark:text-slate-400">
                        Phone: +91 98765 43210
                      </p>

                      <p className="text-gray-600 dark:text-slate-400">
                        Email: support@ebrand.in
                      </p>
                    </div>
                  </li>

                  {/* Working Hours */}
                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-900 text-gray-50">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6"
                      >
                        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
                        <path d="M12 7v5l3 3" />
                      </svg>
                    </div>

                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium leading-6 text-gray-900 dark:text-white">
                        Customer Support Hours
                      </h3>

                      <p className="text-gray-600 dark:text-slate-400">
                        Monday - Saturday: 9:00 AM - 8:00 PM
                      </p>

                      <p className="text-gray-600 dark:text-slate-400">
                        Sunday: 10:00 AM - 4:00 PM
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Right Side Form */}
              <div
                className="card h-fit max-w-6xl rounded-lg bg-white dark:bg-slate-900 p-5 shadow-lg md:p-12"
                id="form"
              >
                <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                  Send Us Your Query
                </h2>

                <form id="contactForm">
                  <div className="mb-6">
                    {/* Name */}
                    <div className="mx-0 mb-4">
                      <input
                        type="text"
                        id="name"
                        autoComplete="given-name"
                        placeholder="Enter your full name"
                        className="w-full rounded-md border border-gray-300 py-3 pl-4 pr-4 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-gray-300"
                        name="name"
                      />
                    </div>

                    {/* Email */}
                    <div className="mx-0 mb-4">
                      <input
                        type="email"
                        id="email"
                        autoComplete="email"
                        placeholder="Enter your email address"
                        className="w-full rounded-md border border-gray-300 py-3 pl-4 pr-4 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-gray-300"
                        name="email"
                      />
                    </div>

                    {/* Message */}
                    <div className="mx-0 mb-4">
                      <textarea
                        id="textarea"
                        name="textarea"
                        cols={30}
                        rows={5}
                        placeholder="Write your message here..."
                        className="w-full rounded-md border border-gray-300 py-3 pl-4 pr-4 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-gray-300"
                        defaultValue={""}
                      />
                    </div>
                  </div>

                  {/* Button */}
                  <div className="text-center">
                    <button
                      type="submit"
                      className="w-full rounded-md bg-blue-800 px-6 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
                    >
                      Submit Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-10 overflow-hidden rounded-lg px-4 sm:px-10 lg:px-20">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923087028!2d77.06889931640624!3d28.527280500000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2ff5c8f0dff%3A0x5c9c8f7f8b9c9c9c!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1619524992238!5m2!1sen!2sin"
            width="100%"
            height={480}
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="EBRAND Location"
          />
        </div>
      </section>
    </>
  );
};

export default Contact;