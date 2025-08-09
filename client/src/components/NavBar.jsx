import { NavLink } from "react-router-dom";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { useState} from "react";
import { FaBars } from "react-icons/fa";

export const NavBar=()=>{
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
      };
   return (
    <nav className={`navbar ${menuOpen ? "open" : ""}`}>
            <div className="logo">
              <img
                src="https://downloadr2.apkmirror.com/wp-content/uploads/2018/08/5b63527fabbb1.png"
                alt="logo"
                width="40px"
                height="40px"
              />
              <span>FinTrac</span>
            </div>
            <div className="hamburger" onClick={toggleMenu}>
              <FaBars size={24} color="black" />
            </div>
            <div className={`homeMenu`}>
              <NavLink to="/" className="a">Home</NavLink>
              <NavLink to="/dashboard" className="a">Dashboard</NavLink>
              <SignedOut>
                <NavLink to="/signIn" className="a signUp" style={{width:'fit-content',background:'#6162eb'}}>Login</NavLink>
                <NavLink to="/signUp" className="a signUp" style={{width:'fit-content',background:'#6162eb'}}>Sign Up</NavLink>
              </SignedOut>
              <SignedIn><UserButton /></SignedIn>
            </div>
          </nav>
   )
}