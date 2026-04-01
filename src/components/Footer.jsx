import { Twitter, Linkedin, Github, Youtube, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroIcon from '../assets/images/hero.svg'

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      {/* Top wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" className="w-full block fill-brand-900" style={{marginTop:'-1px'}}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" opacity="0.3" fill="#1e2e6b"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center">
                <img src={HeroIcon} alt="MokshPath Logo" className="w-8 h-8" />
              </div>
              <span className="font-display font-bold text-xl">
                Moksh<span className="text-ember-400">Path</span>
              </span>
            </div>
            <p className="text-brand-300 text-sm leading-relaxed">
              The future of school assessments. Bridging academia and industry for the next generation of learners.
            </p>
            <div className="flex gap-3 mt-5">
              {[Twitter, Linkedin, Github, Youtube].map((Icon, i) => (
                <button key={i} className="w-8 h-8 rounded-lg bg-brand-800 hover:bg-ember-500 flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Platform', links: ['Features', 'Courses', 'Pricing', 'API'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
            { title: 'Support', links: ['Help Center', 'Contact', 'Privacy', 'Terms'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-white mb-4 text-sm tracking-wider uppercase">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-brand-300 hover:text-ember-400 text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-brand-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-white font-medium">Stay ahead with MokshPath</p>
              <p className="text-brand-300 text-sm">Get weekly learning insights & updates.</p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <div className="flex items-center gap-2 flex-1 md:w-72 bg-brand-800 rounded-xl px-4 py-3 border border-brand-700">
                <Mail className="w-4 h-4 text-brand-400" />
                <input type="email" placeholder="Enter your email"
                  className="bg-transparent text-sm text-white placeholder-brand-400 outline-none flex-1" />
              </div>
              <button className="px-5 py-3 bg-ember-500 hover:bg-ember-600 text-white text-sm font-medium rounded-xl transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-brand-800 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-brand-400 text-xs">© 2025 MokshPath. All rights reserved.</p>
          <p className="text-brand-400 text-xs">Designed for ambitious learners everywhere.</p>
        </div>
      </div>
    </footer>
  )
}
