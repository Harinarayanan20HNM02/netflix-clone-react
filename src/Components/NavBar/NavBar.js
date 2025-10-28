import React, { useState, useEffect } from 'react';
import "./NavBar.css";

function NavBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`navbar ${show ? "nav_black" : ""}`}>
      <div className="nav_contents">
        <img
          className="logo"
          src="https://pngimg.com/uploads/netflix/netflix_PNG25.png"
          alt="NETFLIX"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/100x34?text=Logo'; }}
        />

        <ul className="nav_links">
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
        </ul>

        <img
          className="avatar"
          src="https://wallpapers.com/images/hd/netflix-profile-pictures-1000-x-1000-qo9h82134t9nv0j0.jpg"
          alt="AVATAR"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/35'; }}
        />
      </div>
    </div>
  );
}

export default NavBar;
