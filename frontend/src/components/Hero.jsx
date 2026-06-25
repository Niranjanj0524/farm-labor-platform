import { Link } from "react-router-dom";
import {
  FaUsers,
  FaSeedling,
  FaHandshake,
  FaArrowRight,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-green-50 via-white to-green-100 py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
              🌾 Smart Agriculture Platform
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mt-6 leading-tight">
              Farm Labor
              <span className="text-green-700">
                {" "}
                Sharing &
              </span>
              <br />
              Booking Platform
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-8">
              A digital platform that connects farmers with nearby agricultural
              laborers for sowing, harvesting, weeding, sugarcane cutting,
              grape farming, onion harvesting, and many more activities.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                to="/farmer-register"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition"
              >
                Get Started
                <FaArrowRight />
              </Link>

              <Link
                to="/labor-register"
                className="border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-8 py-4 rounded-lg font-semibold transition"
              >
                Join as Labor
              </Link>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex justify-center">

            <div className="grid grid-cols-2 gap-6">

              {/* Card 1 */}

              <div className="bg-white shadow-xl rounded-2xl p-6 text-center hover:-translate-y-2 transition">

                <FaUsers className="text-5xl text-green-600 mx-auto" />

                <h2 className="text-3xl font-bold mt-4">
                  1000+
                </h2>

                <p className="text-gray-600 mt-2">
                  Registered Farmers
                </p>

              </div>

              {/* Card 2 */}

              <div className="bg-white shadow-xl rounded-2xl p-6 text-center hover:-translate-y-2 transition">

                <FaSeedling className="text-5xl text-green-600 mx-auto" />

                <h2 className="text-3xl font-bold mt-4">
                  5000+
                </h2>

                <p className="text-gray-600 mt-2">
                  Skilled Laborers
                </p>

              </div>

              {/* Card 3 */}

              <div className="bg-white shadow-xl rounded-2xl p-6 text-center hover:-translate-y-2 transition">

                <FaHandshake className="text-5xl text-green-600 mx-auto" />

                <h2 className="text-3xl font-bold mt-4">
                  2500+
                </h2>

                <p className="text-gray-600 mt-2">
                  Successful Bookings
                </p>

              </div>

              {/* Card 4 */}

              <div className="bg-green-600 text-white shadow-xl rounded-2xl p-6 text-center hover:-translate-y-2 transition">

                <h2 className="text-5xl font-bold">
                  24×7
                </h2>

                <p className="mt-4">
                  Emergency Labor Support
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;