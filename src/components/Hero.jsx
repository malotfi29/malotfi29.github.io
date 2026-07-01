

export default function Hero() {
  return (
    <section className=" py-24 min-h-120 flex items-center justify-center text-center px-8 bg-linear-to-br from-[#0d0d0d] via-[#3a0b72] to-[#2d1b69] bg-size-[400%_400%] animate-gradient">
      <div className="flex flex-col items-center gap-6">
        <div className="w-32 h-32 rounded-full bg-white/10 flex items-center justify-center border-4 border-[#c77dff]/50">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="#c77dff"
            className="w-16 h-16"
          >
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
        </div>

        <h1 className="text-5xl font-extrabold text-[#c77dff]">Negar Lotfi</h1>

        <p className="text-2xl text-[#c77dff]/80 font-medium">
          Frontend Developer
        </p>

        <p className="text-lg text-[#9d9db5] max-w-md">
          Passionate about building beautiful and functional web experiences
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#projects"
            style={{padding: "0.75rem 2rem"}}
            className=" bg-linear-to-r from-[#c77dff] to-[#ff6eb4] text-white rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-transform"
          >
            View My Work
          </a>
          <a
            href="#contact"
            style={{padding: "0.75rem 2rem"}}
            className=" bg-transparent text-[#c77dff] rounded-full font-bold text-lg border-2 border-[#c77dff]/70 hover:scale-105 transition-transform"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
