export default function BackgroundBlobs() {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#2d1b69] opacity-20 rounded-full blur-[100px]" />
        <div className="absolute top-[30%] right-[-10%] w-[450px] h-[450px] bg-[#3a0b72] opacity-15 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-[#0d0d0d] opacity-15 rounded-full blur-[100px]" />
      </div>
    );
  }