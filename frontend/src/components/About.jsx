import {
  FaTractor,
  FaUserFriends,
  FaClock,
  FaMoneyBillWave,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center">

          <h2 className="text-4xl md:text-5xl font-bold text-green-700">
            About Our Platform
          </h2>

          <p className="mt-6 text-gray-600 text-lg max-w-3xl mx-auto leading-8">
            Farm Labor Sharing & Booking Platform is a digital solution
            designed to connect farmers with nearby skilled agricultural
            laborers. It simplifies hiring, improves productivity, and
            provides employment opportunities in rural areas.
          </p>

        </div>

        {/* Content */}

        <div className="grid lg:grid-cols-2 gap-14 mt-16">

          {/* Left */}

          <div>

            <h3 className="text-3xl font-bold text-gray-800">
              Why This Platform?
            </h3>

            <p className="mt-6 text-gray-600 leading-8">

              Farmers often face difficulties in finding laborers during
              harvesting, sowing, weeding, and other seasonal activities.
              This platform provides a quick and reliable way to connect
              farmers with available laborers nearby.

            </p>

            <div className="mt-10 space-y-6">

              <div className="flex gap-4">

                <FaClock className="text-green-600 text-4xl" />

                <div>

                  <h4 className="font-bold text-xl">
                    Save Time
                  </h4>

                  <p className="text-gray-600 mt-2">
                    Find workers instantly without searching manually.
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <FaMoneyBillWave className="text-green-600 text-4xl" />

                <div>

                  <h4 className="font-bold text-xl">
                    Transparent Wages
                  </h4>

                  <p className="text-gray-600 mt-2">
                    Clearly define wages before confirming bookings.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div className="bg-green-50 rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition">

              <FaTractor className="text-5xl text-green-600" />

              <h3 className="text-2xl font-bold mt-5">
                For Farmers
              </h3>

              <p className="mt-4 text-gray-600 leading-7">

                Post labor requirements, search skilled workers,
                manage attendance, payments, and bookings in one place.

              </p>

            </div>

            <div className="bg-blue-50 rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition">

              <FaUserFriends className="text-5xl text-blue-600" />

              <h3 className="text-2xl font-bold mt-5">
                For Laborers
              </h3>

              <p className="mt-4 text-gray-600 leading-7">

                Register your skills, receive nearby work requests,
                accept jobs, and track your earnings.

              </p>

            </div>

            <div className="bg-yellow-50 rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition sm:col-span-2">

              <h3 className="text-2xl font-bold text-center">
                Our Mission
              </h3>

              <p className="text-center mt-4 text-gray-600 leading-8">

                To build a reliable digital ecosystem that empowers
                farmers and laborers through easy communication,
                transparent hiring, and efficient workforce management.

              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;