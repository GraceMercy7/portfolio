







import React from "react";
import Tilt from "react-parallax-tilt"; // ✅ Updated import
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

// ✅ Import your image
import profileImage from "../assets/profile.jpg";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt
    tiltMaxAngleX={45}
    tiltMaxAngleY={45}
    scale={1.05}
    transitionSpeed={450}
    className="xs:w-[250px] w-full"
  >
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
        <img
          src={icon}
          alt="web-development"
          className="w-16 h-16 object-contain"
        />
        <h3 className="text-white text-[20px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      {/* === Flex container for Overview text + Image === */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* === Text Section === */}
        <div className="flex-1">
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>Introduction</p>
            <h2 className={styles.sectionHeadText}>Overview.</h2>
          </motion.div>

          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
          >
            I'm a skilled software developer with experience in TypeScript and
            JavaScript, and expertise in frameworks like React, Vue, Angular,
            Node.js, and Three.js. I'm a quick learner and collaborate closely
            with clients to create efficient, scalable, and user-friendly
            solutions that solve real-world problems. Let's work together to
            bring your ideas to life!
          </motion.p>
        </div>

        {/* === Image Section === */}
        <motion.div
          variants={fadeIn("left", "spring", 0.5, 0.75)}
          className="flex justify-center md:justify-end flex-1"
        >
          <img
            src={profileImage}
            alt="Profile"
            className="w-[280px] h-[280px] rounded-2xl object-cover shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </motion.div>
      </div>

      {/* === Service Cards Section === */}
      <div className="mt-20 flex flex-wrap gap-10 justify-center md:justify-start">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
