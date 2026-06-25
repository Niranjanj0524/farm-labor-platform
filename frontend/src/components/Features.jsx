import {
  FaClipboardList,
  FaSearchLocation,
  FaMoneyCheckAlt,
  FaStar,
  FaUserCheck,
  FaBell,
} from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaClipboardList className="text-5xl text-green-600" />,
      title: "Easy Labor Booking",
      description:
        "Farmers can quickly post labor requirements and hire workers without searching manually.",
    },
    {
      icon: <FaSearchLocation className="text-5xl text-blue-600" />,
      title: "Nearby Labor Search",
      description:
        "Find available laborers based on village, skills, experience, and availability.",
    },
    {
      icon: <FaMoneyCheckAlt className="text-5xl text-yellow-500" />,
      title: "Secure Payments",
      description:
        "Maintain wage records, payment history, and payment status in one place.",
    },
    {
      icon: <FaUserCheck className="text-5xl text-purple-600" />,
      title: "Attendance Management",
      description:
        "Mark daily attendance of workers and automatically calculate wages.",
    },
    {
      icon: <FaStar className="text-5xl text-orange-500" />,
      title: "Ratings & Reviews",
      description:
        "Farmers and laborers can rate each other to build trust and transparency.",
    },
    {
      icon: <FaBell className="text-5xl text-red-500" />,
      title: "Emergency Requests",
      description:
        "Send urgent labor requests to nearby workers during harvesting or emergencies.",
    },
  ];

  return (
    <section
      id="features"
      className="py-20 bg-gradient-to-br from-green-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-5xl font-bold text-green-700">
            Platform Features
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-3xl mx-auto">
            Everything farmers and laborers need in one smart platform.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-3 hover:shadow-2xl transition duration-300"
            >
              <div className="flex justify-center">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-center mt-6">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-center mt-4 leading-7">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;