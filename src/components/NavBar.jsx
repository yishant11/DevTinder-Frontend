import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { removeUser } from "../utils/userSlice";
import BASE_URL from "../utils/constants";
import axios from "axios";
import toast from "react-hot-toast";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";

const links = [["Discover", "/feed"], ["Connections", "/connection"], ["Requests", "/requests"], ["Premium", "/premium"]];

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      const res = await axios.post(`${BASE_URL}/logout`, {}, { withCredentials: true });
      dispatch(removeUser());
      navigate("/login");
      toast.success(res.data.message || "Signed out successfully");
    } catch {
      toast.error("Could not sign out. Please try again.");
    }
  };

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link to="/feed" className="brand" aria-label="DevTinder home"><span className="brand-mark">✦</span> devtinder</Link>
        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, to]) => <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>{label}</NavLink>)}
        </nav>
        <div className="nav-actions">
          {user && <>
            <span className="nav-welcome">Hey, {user.firstName}{user.isPremium && <CheckBadgeIcon style={{ width: 16, display: "inline", verticalAlign: "middle", marginLeft: 5, color: "#5a96d2" }} title="Premium member" />}</span>
            <Link to="/profile" className="nav-profile" aria-label="Edit profile">
              <img className="nav-avatar" src={user.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.firstName || "D")}&background=f4d8ce&color=553d36`} alt="" />
            </Link>
            <button className="secondary-button" onClick={handleLogout} style={{ padding: "9px 13px", fontSize: 13 }}>Log out</button>
          </>}
          <button className="nav-menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>☰</button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
