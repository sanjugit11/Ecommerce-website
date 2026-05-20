import React from "react";

const PrivetPolicy = () => {
  return (
    <>
      <div className="bg-gray-100 py-16 px-4 sm:px-8 lg:px-20">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-8 md:p-14">
          
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">
              Privacy Policy
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              Your privacy and data security are important to us at EBRAND.
            </p>
          </div>

          {/* Section 1 */}
          <div className="mb-10">
            <h3 className="text-2xl font-semibold text-blue-800 mb-4">
              Information We Collect
            </h3>

            <p className="text-gray-700 leading-8 text-lg">
              EBRAND collects basic customer information such as your name,
              mobile number, email address, delivery address, and payment
              details to process your orders smoothly. We may also collect
              browsing information to improve your shopping experience and
              provide better product recommendations.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-10">
            <h3 className="text-2xl font-semibold text-blue-800 mb-4">
              How We Use Your Information
            </h3>

            <p className="text-gray-700 leading-8 text-lg">
              Your information is used only for order processing, customer
              support, delivery updates, and improving our services. EBRAND does
              not sell or share your personal information with third-party
              companies for marketing purposes without your permission.
            </p>
          </div>

          {/* Section 3 */}
          <div className="mb-10">
            <h3 className="text-2xl font-semibold text-blue-800 mb-4">
              Secure Payments
            </h3>

            <p className="text-gray-700 leading-8 text-lg">
              All transactions on EBRAND are protected using secure payment
              gateways and encrypted technology. We take strong security
              measures to keep your payment details and personal information
              safe and protected.
            </p>
          </div>

          {/* Section 4 */}
          <div className="mb-10">
            <h3 className="text-2xl font-semibold text-blue-800 mb-4">
              Cookies & Website Usage
            </h3>

            <p className="text-gray-700 leading-8 text-lg">
              EBRAND uses cookies to improve website performance, remember user
              preferences, and provide a personalised shopping experience. You
              can disable cookies anytime through your browser settings if you
              prefer.
            </p>
          </div>

          {/* Section 5 */}
          <div>
            <h3 className="text-2xl font-semibold text-blue-800 mb-4">
              Contact Us
            </h3>

            <p className="text-gray-700 leading-8 text-lg">
              If you have any questions regarding our Privacy Policy, feel free
              to contact the EBRAND support team. We are committed to providing
              a safe, transparent, and trustworthy online shopping experience
              for all our customers across India.
            </p>

            <div className="mt-6 p-5 rounded-lg bg-blue-50 border border-blue-200">
              <p className="text-gray-800 font-medium">
                📧 Email: support@ebrand.in
              </p>

              <p className="text-gray-800 font-medium mt-2">
                📞 Phone: +91 98765 43210
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivetPolicy;