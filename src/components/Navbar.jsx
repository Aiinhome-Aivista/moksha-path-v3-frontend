import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import HeroIcon from '../assets/images/hero.svg'

// Define the navigation items and their corresponding section IDs
const navItems = [
  { name: 'Features', id: 'features' },
  { name: 'Courses', id: 'courses' },
  { name: 'Three Pillars', id: 'three-pillars' },
  { name: 'Flagship', id: 'flagship-courses' },
  { name: 'Challenge', id: 'challenge' },
  // { name: 'Python AI', id: 'python-ai' },
  // { name: 'Testimonials', id: 'testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Helper function for smooth scrolling
  const handleScroll = (e, id) => {
    e.preventDefault();
    setOpen(false); // Close mobile menu if open
    const element = document.getElementById(id);
    if (element) {
      // Offset by 80px to account for the fixed navbar
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-brand-800/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" onClick={handleLogoClick} className="flex items-center gap-2 group flex-shrink-0 cursor-pointer">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <img src={HeroIcon} alt="MokshPath Logo" className="w-8 h-8" />
            </div>
            <span className={`font-display font-bold text-xl ${scrolled ? 'text-brand-800' : 'text-white'}`}>
              Moksh<span className="text-ember-500">Path</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {navItems.map(item => (
              <a 
                key={item.name} 
                href={`#${item.id}`}
                onClick={(e) => handleScroll(e, item.id)}
                className={`text-sm font-medium hover:text-ember-500 transition-colors whitespace-nowrap ${
                  scrolled ? 'text-slate-600' : 'text-white/90 hover:text-white'
                }`}>
                {item.name}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <Link to="/login"
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                scrolled
                  ? 'text-brand-800 hover:bg-brand-50'
                  : 'text-white hover:bg-white/10'
              }`}>
              Sign In
            </Link>
            <Link to="/login"
              className="text-sm font-medium px-4 py-2 rounded-lg bg-ember-500 hover:bg-ember-600 text-white shadow-md hover:shadow-ember-500/30 transition-all">
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setOpen(!open)}
            className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-brand-800' : 'text-white'}`}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white shadow-xl border-t border-brand-100 max-h-[85vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {navItems.map(item => (
              <a 
                key={item.name} 
                href={`#${item.id}`}
                onClick={(e) => handleScroll(e, item.id)}
                className="block text-sm font-medium text-slate-600 hover:text-brand-800 px-3 py-3 rounded-lg hover:bg-brand-50">
                {item.name}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-3">
              <Link to="/login" onClick={() => setOpen(false)}
                className="text-center text-sm font-medium px-4 py-3 rounded-lg border border-brand-200 text-brand-800 hover:bg-brand-50">
                Sign In
              </Link>
              <Link to="/login" onClick={() => setOpen(false)}
                className="text-center text-sm font-medium px-4 py-3 rounded-lg bg-ember-500 text-white hover:bg-ember-600">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}