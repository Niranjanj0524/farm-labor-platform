import { Link } from "react-router-dom";

function DropdownMenu({ title, links }) {
  return (
    <div className="relative group">
      <button className="font-medium text-gray-700 hover:text-green-700 transition">
        {title}
      </button>

      <div
        className="
          absolute right-0 mt-2
          w-52
          bg-white
          rounded-lg
          shadow-xl
          opacity-0
          invisible
          group-hover:opacity-100
          group-hover:visible
          transition-all
          duration-300
          z-50
        "
      >
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="block px-5 py-3 hover:bg-green-100 transition"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default DropdownMenu;