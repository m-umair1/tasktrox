import Image from "next/image";
import logo from "@/assets/nav-logo.png";
import {
  usefulLinks,
  companyLinks,
  supportLinks,
} from "@/components/Footer/links";
import "./Footer.scss";

const Footer = () => {
  return (
    <div className="footer-main">
      <div className="footer-main__upper">
        <div className="footer-main__upper__left">
          <Image
            src={logo}
            alt="logo-img"
            className="navbar__logo"
            width={123}
            height={36}
          />
          <h1 className="footer-main__upper__left__h1 heading-m">
            Get organized, simplify your <br /> workflow,
            <span className="dim">
              {" "}
              and move faster <br /> as a team.
            </span>
          </h1>
        </div>
        <div className="footer-main__upper__right">
          <div className="footer-main__upper__right__list">
            <ul>
              <li className=" heading-xs">Useful Links</li>
              {usefulLinks.map((link, index) => (
                <li className="text-m" key={index}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
            <ul>
              <li className=" heading-xs">Company</li>
              {companyLinks.map((link, index) => (
                <li className="text-m" key={index}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
            <ul>
              <li className=" heading-xs">Support</li>
              {supportLinks.map((link, index) => (
                <li className="text-m" key={index}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="hr"></div>

      <div className="footer-main__lower">
        <p>© 2023 Tasktrox. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
