import { Link } from "react-router-dom";
import "../styles/home.css";
import { useEffect } from "react";
import { arrowIcon } from "../assets/icons";
import { heroImg, sectionImg } from "../assets/images";
import { LatestBlogs } from "../components";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in",
      offset: 120,
    });
  }, []);

  return (
    <>
      {/* Hero Starts */}
      <section className="container heroSection " data-aos="fade-in">
        <div className="heroImageContainerLittle">
          <img src={heroImg} alt="" className="heroImg" />
        </div>

        <div>
          <div className="fixedContent">
            <h1>Hey There, I'm Sohbat Ali</h1>
            <h4>
              Lecturer At KIU International University, and a lifelong Learner
            </h4>
            <div className="buttonContainer">
              <Link to="/blogs">
                <button className="button">Read Blog</button>
              </Link>
            </div>
          </div>
        </div>
        <div className="heroImgContainer">
          <img src={heroImg} alt="" className="heroImg" />
        </div>
      </section>

      {/* Other sections Start */}
      <section className="container sectionContainer " data-aos="fade-down">
        <div className="imgContainer">
          <img src={sectionImg} alt="Section Image" />
        </div>
        <div>
          <h2>Over Fifteen Years at the Helm of Learning</h2>
          <p>
            Since 2005, I have been guiding minds and nurturing a love for
            language at Karakoram International University, fostering in
            students not only academic excellence but also a lifelong
            appreciation for the written word.
          </p>
        </div>
      </section>

      {/* Students Taught Section */}
      <section
        className="container darkContainer shadow"
        data-aos="fade-right"
        data-aos-duration="500"
      >
        <h2>1000+ Students Taught</h2>
      </section>

      {/* Latest Blogs Section */}
      {/* <section className="fullContainer latestBlogsContainer">
        <h2>Latest Blogs</h2>
        <div className="latestContainer">
          <img src={arrowIcon} alt="Arrow Icon" className="arrowIcon left" />
          <img src={arrowIcon} alt="Arrow Icon" className="arrowIcon right" />
          <img src={heroImg} alt="" className="blogCover" />
          <div className="content">
            <h1>Latest Books of the Year 2025</h1>
            <h3>Best books to read this year</h3>
          </div>
        </div>
      </section> */}
      <LatestBlogs />

      {/* Converse section */}
      <section className="container converseSection">
        <h2>Let us Converse</h2>
        <Link to="/contact">
          <button className="button">Contact</button>
        </Link>
      </section>
    </>
  );
};

export default Home;
