import { TfiEmail } from "react-icons/tfi";
import { SlSocialLinkedin } from "react-icons/sl";
import { FaGithub } from "react-icons/fa";


export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-8  min-h-100 flex items-center justify-center text-center"
    >
      <div className="max-w-2xl mx-auto flex flex-col  gap-6">
        <h2 className="text-4xl font-extrabold mb-6 text-violet-600">
          Get In Touch
        </h2>

        <p className="text-lg text-gray-500 mb-12 leading-relaxed">
          I&apos;m currently open to new opportunities. Whether you have a
          question or just want to say hi, feel free to reach out!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="mailto:ma.lotfi29@gmail.com"
            style={{padding:"8px"}}
            className="px-8 py-4 bg-linear-to-r from-violet-500 to-pink-500 text-white rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-transform"
          >
            <TfiEmail /> 
          </a>
          <a
            href="https://www.linkedin.com/in/ma-lotfi-aa0a5733b"
            target="_blank"
            style={{padding:"8px"}}
            className="px-8 py-4 bg-white text-violet-600 rounded-full font-bold text-lg shadow-lg border-2 border-violet-200 hover:scale-105 transition-transform"
          >
            <SlSocialLinkedin />
          </a>
          <a
            href="https://github.com/malotfi29"
            target="_blank"
            style={{padding:"8px"}}
            className="px-8 py-4 bg-white text-gray-800 rounded-full font-bold text-lg shadow-lg border-2 border-gray-200 hover:scale-105 transition-transform"
          >
            <FaGithub />
          </a>
        </div>

        <p className="text-gray-400 text-sm">
          © 2026 Negar Lotfi. All rights reserved.
        </p>
      </div>
    </section>
  );
}
