import "./Navbar.scss"

import Image from "next/image"
import logo from "@/assets/nav-logo.png"
const Navbar = () => {
    return ( 

        <nav className="navbar padding">
            <div className="boxed">
                      <Image
                src={logo}
                alt="logo-img"
                className="navbar__logo"
                width={123}
                height={36}
            />

            <ul className="navbar__links text-m">
                <li className="navbar__links__link">Home</li>
                <li className="navbar__links__link">Features</li>
                <li className="navbar__links__link">Solutions</li>
                <li className="navbar__links__link">Pricing</li>
                <li className="navbar__links__link">Resources</li>
            </ul>
            <a   href="#" className="navbar__button button-fill">Get Started</a>
            </div>
      
        </nav>
     );
}
 
export default Navbar;