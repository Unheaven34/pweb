import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const items = [
    { label: 'Input', to: '/' },
    { label: 'Tampilkan', to: '/tampilkan' },
  ];

  const refs = useRef([]);
  const containerRef = useRef(null);
  const [blob, setBlob] = useState({ left: 0, width: 0, opacity: 0 });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const first = refs.current[0];
    if (first && window.innerWidth >= 768) { // Only on desktop
      const rect = first.getBoundingClientRect();
      const parentRect = containerRef.current.getBoundingClientRect();
      setBlob({ left: rect.left - parentRect.left, width: rect.width, opacity: 1 });
    }
  }, []);

  function handleEnter(i) {
    if (window.innerWidth < 768) return; // Disable on mobile
    const el = refs.current[i];
    if (!el || !containerRef.current) return;
    const rect = el.getBoundingClientRect();
    const parentRect = containerRef.current.getBoundingClientRect();
    setBlob({ left: rect.left - parentRect.left, width: rect.width, opacity: 1 });
  }

  function handleLeave() {
    if (window.innerWidth < 768) return; // Disable on mobile
    setBlob((s) => ({ ...s, opacity: 0 }));
  }

  return (
    <nav className="bg-indigo-600 py-3 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        {/* Desktop Navbar */}
        <div 
          ref={containerRef}
          className="relative hidden md:flex justify-center"
        >
          <div
            className="absolute top-1/2 -translate-y-1/2 h-10 bg-gradient-to-br from-indigo-400 to-indigo-500 rounded-full transition-all duration-200 ease-linear z-0 shadow-lg"
            style={{ 
              left: blob.left, 
              width: blob.width, 
              opacity: blob.opacity 
            }}
          />
          <ul className="flex gap-2 justify-center list-none m-0 p-0 relative z-10">
            {items.map((it, i) => (
              <li 
                key={it.to} 
                ref={(el) => (refs.current[i] = el)} 
                onMouseEnter={() => handleEnter(i)} 
                onMouseLeave={handleLeave}
                className="relative"
              >
                <Link 
                  to={it.to} 
                  className="inline-block px-4 py-2.5 rounded-full text-white font-medium transition-colors duration-150 ease-in-out relative z-20 hover:text-white"
                >
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Navbar */}
        <div className="md:hidden flex justify-between items-center">
          <div className="text-white font-bold text-lg">Menu</div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white focus:outline-none p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 bg-indigo-700 rounded-lg overflow-hidden">
            <ul className="flex flex-col gap-0 list-none m-0 p-0">
              {items.map((it) => (
                <li key={it.to} className="border-b border-indigo-500 last:border-b-0">
                  <Link 
                    to={it.to} 
                    className="block px-4 py-3 text-white font-medium hover:bg-indigo-500 transition-colors duration-150"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}