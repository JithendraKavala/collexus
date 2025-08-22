'use client';

export default function ThemeToggle() {
  return (
    <button
      onClick={() => {
        const html = document.documentElement;
        html.classList.toggle('dark');
      }}
      className="text-sm border rounded px-2 py-1 hover:bg-muted transition-colors"
    >
      Toggle theme
    </button>
  );
}

