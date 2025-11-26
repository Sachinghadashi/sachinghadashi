import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";
import "./SocialSidebar.css";

export default function SocialSidebar() {
  return (
    <div className="social-sidebar">
      <a href="https://www.linkedin.com/in/sachinghadashi-189854273" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>
      <a href="https://github.com/Sachinghadashi" target="_blank" rel="noreferrer">
        <FaGithub />
      </a>
      <a href="https://www.instagram.com/sachin_ghadashi09?igsh=MTJmN2k1NnV0eHB3cw==" target="_blank" rel="noreferrer">
        <FaInstagram />
      </a>
      <a href="https://facebook.com/" target="_blank" rel="noreferrer">
        <FaFacebook />
      </a>
    </div>
  );
}
