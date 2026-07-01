import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { SlSocialLinkedin } from "react-icons/sl";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-8   min-h-120 flex items-center justify-center text-center"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
        <h2 className="text-4xl font-extrabold text-center text-[#651c9c]">
          About Me
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <div>
            <Image
              className=" rounded-full flex items-center justify-center text-7xl shrink-0"
              src="/images/9700_4_04.jpg"
              width={400}
              height={400}
              alt="programmer"
            />
          </div>

          <div>
            <p className="text-lg text-left text-gray-600 mb-4 leading-relaxed">
              Hi! I&apos;m
              <span className="font-bold text-violet-600"> Negar Lotfi</span>, a
              frontend developer passionate about creating beautiful and
              user-friendly web experiences.
            </p>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed text-left">
              I recently completed my frontend training and I&apos;m actively
              looking for my first opportunity to grow and contribute to a real
              team.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed text-left">
              I love turning ideas into real, working products using modern
              technologies like React and Next.js.
            </p>

            <div style={{ paddingTop: "1rem" }} className="flex gap-4 mt-8">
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
          </div>
        </div>
      </div>
    </section>
  );
}
