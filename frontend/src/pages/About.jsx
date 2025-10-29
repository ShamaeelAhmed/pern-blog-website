import { aboutImg } from "../assets/images";
import "../styles/about.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in",
      offset: 120,
    });
  }, []);
  return (
    <section className="container aboutContainer" data-aos="fade-down">
      <img src={aboutImg} alt="" className="aboutImage" />
      <div>
        <h1>About Me</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum
          sapiente reprehenderit dolorem tempora neque modi ea placeat id facere
          corrupti hic impedit aut, dignissimos quas adipisci, iusto architecto
          accusamus deserunt? Lorem ipsum dolor sit amet consectetur adipisicing
          elit. Expedita maiores veniam nostrum, molestiae, quod, dolores
          pariatur impedit quae vel doloribus eligendi adipisci? Nobis
          asperiores illo esse minima explicabo consequatur iste. Earum impedit
          cupiditate modi, ipsam deleniti quaerat maiores aliquid expedita
          deserunt quasi perspiciatis exercitationem eum et, vero rem nihil sunt
          aliquam? Molestiae sit reiciendis possimus assumenda labore deleniti
          eaque esse! Reprehenderit, impedit sunt. At ducimus voluptatem
          sapiente assumenda. Nostrum magnam eveniet, fuga dignissimos quod
          quisquam aliquid ipsa doloremque atque provident expedita, reiciendis
          ut maiores sunt tempore iure unde ab? Enim!
        </p>
      </div>
    </section>
  );
};

export default About;
