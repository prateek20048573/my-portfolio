import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen relative tracking-wide">
      <ScrollyCanvas />
      <Experience />
      <Projects />
      
      {/* Floating Resume Button */}
      <a 
        href="https://drive.google.com/file/d/1NMrm2vXPF8MZQEpaSLzHFZKY0DrD59Wk/view?usp=drivesdk" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-white text-[#121212] px-6 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-110 transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
          <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z"/>
        </svg>
        View Resume
      </a>

      <footer className="py-12 text-center text-gray-500 text-sm border-t border-white/5 mt-10">
        © {new Date().getFullYear()} Prateek Chawla.
      </footer>
    </main>
  );
}
