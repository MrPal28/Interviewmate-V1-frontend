
import { Zap, Github, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-neutral-950 rounded-full">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <Zap size={16} className="text-white fill-white" />
          </div>
          <span className="text-sm font-semibold text-white">
            Interview <span className="text-indigo-500">Mate</span>
          </span>
        </div>

        {/* Links */}
        <div className="flex gap-6 text-xs text-gray-400">
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>

        {/* Social */}
        <div className="flex gap-3">
          {[Twitter, Github, Linkedin].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

      </div>

      {/* Copyright */}
      <div className="text-center text-[11px] text-gray-500 pb-4">
        © {year} Interview Mate - All rights reserved.
        Build with ❤️ by InterviewMate Team
      </div>
    </footer>
  );
};

export default Footer;
