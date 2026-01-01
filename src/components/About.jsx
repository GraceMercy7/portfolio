




import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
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
            I'm a passionate <span className="text-[#915EFF] font-semibold">Full Stack Developer</span> with expertise in building end-to-end web solutions. 
            Proficient in <span className="text-white">TypeScript</span> and <span className="text-white">JavaScript</span>, I specialize in modern frameworks 
            like <span className="text-white">React</span>, <span className="text-white">Next.js</span>, <span className="text-white">Vue.js</span>, 
            <span className="text-white"> Node.js</span>, and <span className="text-white">Three.js</span>. 
            I excel at creating efficient, scalable, and user-friendly applications that solve real-world problems. 
            With a keen eye for performance optimization and a passion for clean code, I collaborate closely with teams 
            to transform ideas into exceptional digital experiences. Let's build something amazing together!
          </motion.p>
        </div>

        {/* === Image Section === */}
        <motion.div
          variants={fadeIn("left", "spring", 0.5, 0.75)}
          className="flex justify-center md:justify-end flex-1"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#915EFF] via-[#00cea8] to-[#bf61ff] rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            <img
              src={profileImage}
              alt="Profile"
              className="relative w-[300px] h-[300px] rounded-3xl object-cover shadow-2xl border-4 border-[#915EFF]/20 group-hover:scale-105 transition-all duration-500 group-hover:border-[#915EFF]/50"
            />
          </div>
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
