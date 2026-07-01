import { RiTailwindCssLine } from "react-icons/ri";
import { ImHtmlFive2 } from "react-icons/im";
import { FaCss3 } from "react-icons/fa";
import { IoLogoNodejs } from "react-icons/io";
import { FaReact } from "react-icons/fa";
import { IoIosGitMerge } from "react-icons/io";
import { FaGithub } from "react-icons/fa";
const skills = [
  { name: "HTML5", emoji: <ImHtmlFive2 />, color: "bg-orange-100 text-orange-600" },
  { name: "CSS3", emoji: <FaCss3 />, color: "bg-blue-100 text-blue-600" },
  { name: "JavaScript", emoji: <IoLogoNodejs />, color: "bg-yellow-100 text-yellow-600" },
  { name: "React", emoji: <FaReact />, color: "bg-cyan-100 text-cyan-600" },
  { name: "Next.js", emoji: "▲", color: "bg-gray-100 text-gray-800" },
  { name: "Tailwind CSS", emoji: <RiTailwindCssLine />, color: "bg-teal-100 text-teal-600" },
  { name: "Git", emoji: <IoIosGitMerge />, color: "bg-red-100 text-red-600" },
  { name: "GitHub", emoji: <FaGithub />, color: "bg-purple-100 text-purple-600" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-8 min-h-100   w-full flex justify-center items-center">
      <div className=" flex flex-col  gap-6 max-w-4xl w-1/2  mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-16 text-violet-600">
          Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              style={{padding:"5px"}}
              className={`${skill.color} rounded-2xl p-6 flex flex-col items-center gap-3 shadow-sm hover:scale-105 transition-transform cursor-default`}
            >
              <span className="text-4xl">{skill.emoji}</span>
              <span className="font-bold text-sm">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}