import { linkedinIcon, facebookIcon, instagramIcon } from "../assets/icons";
const Footer = () => {
  return (
    <footer className="fullContainer">
      <div>Copyright@2025</div>
      <div className="socialsContainer">
        <img src={linkedinIcon} alt="linkedin" className="socials" />
        <img src={facebookIcon} alt="facebook" className="socials" />
        <img src={instagramIcon} alt="instagram" className="socials" />
      </div>
    </footer>
  );
};

export default Footer;
