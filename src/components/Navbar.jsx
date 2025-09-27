import React, { useEffect, useState } from "react";
import Logo from "../assets/cookify-logo-1.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Link to={"/"}>
        <img
          style={{ width: "100px", textAlign: "center" }}
          src={Logo}
          alt=""
        />
      </Link>
      <div>
        <Link to={"/"}>Home</Link>
        <Link to={"/favorites"}>Favorites</Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
