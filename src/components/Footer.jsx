import { NavLink } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const navLinks = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Projects", path: "/projects" },
    { id: 4, name: "Contact", path: "/contact" },
  ];

  const contactDetails = [
    "Ready to innovate?Get in touch with our team.",
    "#Dshub Hackathon 2025",
    "#FutureBuilders",
    "#AI4Good",
  ];
  const TracksDetails = [
    { id: 1, name: "Frontend Development", path: "/" },
    { id: 2, name: "Backend Development", path: "/" },
    { id: 3, name: "AI & Machine learning", path: "/" },
    { id: 4, name: "UI/UX design", path: "/" },
  ];
  return (
    <section>
  <div className="flex justify-between px-8">
    {/* Logo Section */}
    <div>
      <img src="/dshub-logo.png" alt="" className="logo" />
      <p>Building the future through innovation and collaboration.</p>
    </div>

    {/* Quick Links */}
    <div>
      <h2 className="pb-4">Quick Links</h2>
      <nav className="flex flex-col gap-6">
        {navLinks.map((link) => (
          <NavLink
            key={link.id}
            to={link.path}
            className={({ isActive }) =>
              `text-lg ${
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-500"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </div>

    {/* Our Tracks */}
    <div>
      <h2 className="pb-4">Our Tracks</h2>
      <nav className="flex flex-col gap-6">
        {TracksDetails.map((link) => (
          <NavLink
            key={link.id}
            to={link.path}
            className={({ isActive }) =>
              `text-[1em] ${
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-500"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </div>

    {/* Connect */}
    <div>
      <h2 className="pb-4">Connect</h2>

      <div>
        {contactDetails.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  </div>

  <footer className="footer">
    <div className="wrap-footer-row">
      <span>
        © Dshub Hackathon {new Date().getFullYear()}. All Rights Reserved.
      </span>
    </div>
  </footer>
</section>
    
  )
}
