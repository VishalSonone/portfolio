import React from "react";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-gray-900 text-gray-400 py-4 text-center shadow-inner">
      <p className="text-sm">
        © {new Date().getFullYear()} Vishal • Built with React + TailwindCSS
      </p>
    </footer>
  );
}
