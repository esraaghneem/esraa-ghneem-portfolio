import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="wrap flex flex-col items-center justify-between gap-5 text-sm text-muted sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Esraa Ghneem. Built with React and Tailwind CSS.</p>
        <a href="#top" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-medium transition hover:border-rose/50 hover:text-rose">
          <ArrowUp size={15} /> Back to top
        </a>
      </div>
    </footer>
  );
}
