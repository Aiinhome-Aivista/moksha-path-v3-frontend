import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  ArrowRight, Sparkles, Brain, BarChart3, Activity,
  Atom, FlaskConical, Calculator, Lightbulb, Microscope,
  Star, ChevronRight, Play, CheckCircle, Zap, Users, Award, TrendingUp,
  AlertCircle, Clock, Briefcase, Code, Target
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import heroSvg from '../assets/images/hero.svg'






// ─── Hero ───────────────────────────────────────────────────────────────────
function Hero() {
  const navigate = useNavigate()
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden noise-overlay">
      {/* Gradient background */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-ember-500/20 blur-3xl" />
        <div className="absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5" />

        {/* Floating elements */}
        <div className="absolute top-20 left-16 w-12 h-12 rounded-2xl glass flex items-center justify-center animate-float" style={{animationDelay:'0s'}}>
          <Atom className="w-6 h-6 text-brand-300" />
        </div>
        <div className="absolute top-32 right-24 w-12 h-12 rounded-2xl glass flex items-center justify-center animate-float" style={{animationDelay:'1.5s'}}>
          <Calculator className="w-6 h-6 text-ember-400" />
        </div>
        <div className="absolute bottom-32 left-24 w-10 h-10 rounded-xl glass flex items-center justify-center animate-float" style={{animationDelay:'3s'}}>
          <FlaskConical className="w-5 h-5 text-brand-300" />
        </div>
        <div className="absolute bottom-40 right-32 w-14 h-14 rounded-2xl glass flex items-center justify-center animate-float" style={{animationDelay:'0.8s'}}>
          <Brain className="w-7 h-7 text-ember-300" />
        </div>

        {/* Grid dots replaced with hero image (smaller, centered) */}
        <img
          src={heroSvg}
          alt="Hero pattern"
          className="absolute top-1/2 left-1/5 -translate-x-1/2 -translate-y-1/2 w-[60%] sm:w-[50%] md:w-[45%] lg:w-[40%] h-auto max-h-[70vh] opacity-100 pointer-events-none object-contain"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <Sparkles className="w-4 h-4 text-ember-400" />
              <span className="text-white/90 text-sm font-medium">Accelerated Programs · 4–8 Weeks</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Bridging <br />
              <span className="relative">
                Academia
                <span className="absolute -bottom-2 left-0 w-full h-1 rounded-full" />
              </span>{' '}
              <span className="text-ember-400">& Industry</span>
            </h1>

            <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl">
             Intensive, skill-specific programs that compress years of learning into weeks of applied expertise - for college students who want to lead.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mb-10">
              {[['10K+', 'Students'], ['50+', 'Courses'], ['95%', 'Placement']].map(([n, l]) => (
                <div key={l} className="text-center">
                  <div className="font-display text-2xl font-bold text-ember-400">{n}</div>
                  <div className="text-white/60 text-xs mt-0.5">{l}</div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate('/login')}
                className="group flex items-center gap-2 px-7 py-4 bg-ember-500 hover:bg-ember-600 text-white font-semibold rounded-2xl shadow-xl shadow-ember-900/30 transition-all hover:scale-105">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group flex items-center gap-2 px-7 py-4 glass text-white font-semibold rounded-2xl hover:bg-white/15 transition-all">
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                  <Play className="w-3 h-3 fill-white ml-0.5" />
                </div>
                Explore Courses
              </button>
            </div>
          </div>

          {/* Right – abstract card cluster */}
          <div className="hidden lg:block relative">
            <div className="relative w-full h-[520px]">
              {/* Central card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 glass rounded-3xl p-6 shadow-2xl animate-float" style={{animationDelay:'0s'}}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-ember-500/20 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-ember-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">AI Learning Path</div>
                    <div className="text-white/50 text-xs">Personalized for you</div>
                  </div>
                </div>
                <div className="space-y-2">
                  {['Physics Mechanics', 'Organic Chemistry', 'Calculus II'].map((t, i) => (
                    <div key={t} className="flex items-center gap-2 p-2 rounded-xl bg-white/5">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-white/80 text-xs">{t}</span>
                      <div className="ml-auto text-white/40 text-xs">{[85, 72, 60][i]}%</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="flex-1 bg-white/10 rounded-full h-1.5">
                    <div className="bg-ember-400 h-full rounded-full" style={{width:'72%'}} />
                  </div>
                  <span className="text-white/50 text-xs">72%</span>
                </div>
              </div>

              {/* Top left mini card */}
              {/* <div className="absolute top-4 left-0 w-48 glass rounded-2xl p-4 animate-float" style={{animationDelay:'2s'}}>
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-4 h-4 text-ember-400" />
                  <span className="text-white text-xs font-medium">Score Trend</span>
                </div>
                <div className="flex items-end gap-1 h-10">
                  {[40,55,48,70,65,80,78].map((h,i) => (
                    <div key={i} className="flex-1 rounded-sm bg-ember-500/60" style={{height:`${h}%`}} />
                  ))}
                </div>
              </div> */}

              {/* Bottom right card */}
              <div className="absolute bottom-8 right-0 w-52 glass rounded-2xl p-4 animate-float" style={{animationDelay:'1s'}}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-ember-500 flex items-center justify-center font-display font-bold text-white">A</div>
                  <div>
                    <div className="text-white text-xs font-medium">Arjun K.</div>
                    <div className="flex">
                      {[...Array(5)].map((_,i) => <Star key={i} className="w-3 h-3 fill-ember-400 text-ember-400" />)}
                    </div>
                  </div>
                </div>
                <p className="text-white/60 text-xs mt-2">"Cleared JEE Advanced after 6 weeks!"</p>
              </div>

              {/* Top right badge */}
              <div className="absolute top-16 right-8 glass rounded-2xl p-3 animate-float" style={{animationDelay:'3.5s'}}>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-ember-400" />
                  <span className="text-white text-xs font-medium">Live Mentors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full fill-slate-50">
          <path d="M0,80 C480,0 960,80 1440,20 L1440,80 Z" />
        </svg>
      </div>
    </section>
  )
}

const features = [
  { icon: Zap, title: 'Industry-Mapped Curriculum', desc: 'Content reviewed by practitioners from Big4 firms and top-tier startups — always current, always relevant to what employers actually need.', color: 'from-brand-500 to-brand-700' },
  { icon: Users, title: 'Mentor-Led Model', desc: 'No pre-recorded "zombie" videos — every session is live, personalized, and guided by an industry practitioner.', color: 'from-ember-400 to-ember-600' },
  { icon: TrendingUp, title: 'Career Acceleration', desc: 'Mock interviews and personalized preparation for your target role — not generic advice.', color: 'from-violet-500 to-purple-700' },
  { icon: Award, title: 'Standardized Evaluation', desc: 'A rigorous yet flexible assessment framework — personalized benchmarks, not one-size-fits-all grades.', color: 'from-teal-500 to-cyan-600' },
]

function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Left Side: Headings */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 text-sm font-medium mb-6">
              <Star className="w-3.5 h-3.5" /> Why MokshPath?
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-900 mb-6 leading-[1.1]">
              What<br />
              <span className="text-ember-500">sets us</span><br />
              apart?
            </h2>
            <p className="text-slate-500 text-lg max-w-md">
              We don't just teach. We prepare you for the real world with industry-relevant skills and personalized mentorship.
            </p>
          </div>

          {/* Right Side: Features Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map(({ icon: Icon, title, desc, color }, i) => (
                <div key={i}
                  className="group relative bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 overflow-hidden">
                  {/* Hover glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-brand-900 text-lg mb-2">{title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}

function Courses() {
  return (
    <section id="courses" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ember-100 text-ember-700 text-sm font-medium mb-4">
            <TrendingUp className="w-3.5 h-3.5" /> Your Path Forward
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-brand-900 mb-4">
            The Learning Journey
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            A structured path from diagnostic assessment to launching your career.
          </p>
        </div>

        {/* Timeline Journey */}
        <div className="relative max-w-5xl mx-auto mb-24">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-1 bg-gradient-to-r from-slate-100 via-ember-200 to-slate-100 z-0 rounded-full" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative z-10">
            {[
              { step: '1', title: 'Diagnostic', desc: 'Pre-assessment to customize your learning path and identify knowledge gaps before you begin.' },
              { step: '2', title: 'Immersion', desc: '3-5 weeks of intensive, hands-on learning with weeknight evenings and weekends to fit your college schedule.' },
              { step: '3', title: 'Application', desc: '2-week "Build Week" — solo or team project solving a real industry case study with full mentor guidance.' },
              { step: '4', title: 'Launch', desc: 'Career fair Demo Day — present your project and participate in mock interviews with industry professionals.' },
            ].map((s, idx) => (
              <div key={s.step} className="relative group animate-slide-up" style={{ animationDelay: `${idx * 150}ms` }}>
                <div className="w-16 h-16 mx-auto bg-white border-4 border-slate-50 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-slate-200/50 relative z-10 group-hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-brand-500 to-ember-500 flex items-center justify-center text-white font-display font-bold text-2xl shadow-inner">
                    {s.step}
                  </div>
                </div>
                <div className="bg-white rounded-3xl p-6 text-center shadow-lg shadow-slate-100 border border-slate-100 group-hover:border-brand-200 group-hover:shadow-xl transition-all h-full">
                  <h3 className="font-display font-bold text-brand-900 text-xl mb-3 group-hover:text-brand-600 transition-colors">{s.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed group-hover:text-slate-700 transition-colors">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Takeaways strip */}
        <div className="rounded-3xl gradient-hero p-8 sm:p-12 relative overflow-hidden noise-overlay max-w-5xl mx-auto shadow-2xl shadow-brand-900/20">
          <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-ember-500/20 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute left-0 bottom-0 w-64 h-64 rounded-full bg-brand-500/20 blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          
          <div className="relative z-10">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
              Every graduate exits with:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 max-w-4xl mx-auto">
              {[
                'A live portfolio of deployed projects',
                'Interview-ready confidence & mock feedback',
                'Industry mentor network access',
                'MokshPath completion certificate',
              ].map((item, i) => (
                <div key={i} className="group flex items-center gap-4 bg-white/10 rounded-2xl p-5 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all hover:-translate-y-1 hover:shadow-lg cursor-default">
                  <div className="w-10 h-10 rounded-full bg-ember-500/20 group-hover:bg-ember-500/30 flex items-center justify-center flex-shrink-0 transition-colors">
                    <CheckCircle className="w-5 h-5 text-ember-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-white/90 text-sm md:text-base font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

function ThreePillars() {
  return (
    <section id="three-pillars" className="py-24 bg-white relative overflow-hidden bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-20 text-center md:text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 text-sm font-medium mb-6">
            <Activity className="w-3.5 h-3.5" /> Our Framework
          </div>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-900 leading-[1.05]">
            The Three Pillars
          </h2>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 relative z-10">
          {[
            {
              title: 'Tech & AI Fluency',
              desc: 'Master coding fundamentals while learning to leverage AI tools to 10× productivity. Understand the math behind algorithms - not just run libraries.',
              icon: Code,
              color: 'from-brand-500 to-brand-700',
            },
            {
              title: 'Business Acumen',
              desc: 'Agile methodologies, product lifecycle management, and go-to-market strategy. Speak the language of business from day one.',
              icon: Briefcase,
              color: 'from-ember-400 to-ember-600',
            },
            {
              title: 'Human Skills',
              desc: 'Strategic communication, stakeholder management, and leadership under pressure - the skills that separate good from exceptional.',
              icon: Users,
              color: 'from-teal-500 to-cyan-600',
            },
          ].map((p, i) => (
            <div key={i} className="bg-slate-50 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 group">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                <p.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display font-bold text-brand-900 text-2xl mb-4 group-hover:text-brand-700 transition-colors">{p.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* The Edge Strip */}
        <div className="bg-brand-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl shadow-brand-900/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-ember-500/20 blur-3xl rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-500/20 blur-3xl rounded-full pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-shrink-0 text-center lg:text-left">
              <h3 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
                The<br className="hidden lg:block"/>
                <span className="text-ember-400">MokshPath</span><br className="hidden lg:block"/>
                Edge
              </h3>
            </div>

            <div className="hidden lg:block w-px h-32 bg-white/20" />
            <div className="block lg:hidden w-32 h-px bg-white/20" />

            <div className="flex-1">
              <p className="text-white/90 text-xl sm:text-2xl leading-relaxed font-medium">
                <span className="text-ember-400 font-bold">"No Black Box" Policy</span> - students understand the math behind every algorithm, not just how to use it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


// ─── Testimonials ─────────────────────────────────────────────────────────────
function Challenge() {
  return (
    <section id='challenge' className="py-24 bg-slate-50 relative overflow-hidden bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-24 items-center">
          {/* Left Side: Header */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-sm font-medium mb-6">
              <AlertCircle className="w-3.5 h-3.5" /> The Challenge
            </div>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-900 mb-6 leading-[1.05]">
              The<br />
              Industry<br />
              <span className="text-ember-500">Dis-connect!</span>
            </h2>
          </div>

          {/* Right Side: Problem & Solution */}
          <div className="lg:col-span-7 space-y-6">
            {/* The Problem */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-slate-200/50 border border-slate-100 relative group z-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-[100px] -z-10 transition-colors group-hover:bg-brand-50/50" />
              <h3 className="font-display text-2xl font-bold text-brand-900 mb-4">
                The Problem
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Traditional curricula lag <span className="font-semibold text-brand-900">3-5 years</span> behind industry trends. Degrees signal foundational knowledge, but rarely signal employability. Employers now ask:
              </p>
              
              <div className="bg-brand-50/50 rounded-2xl p-6 border-l-4 border-l-ember-500">
                <p className="font-display text-2xl font-bold text-brand-900 italic mb-2">
                  "What can you do?"
                </p>
                <p className="text-slate-500 font-medium">— not "What did you study?"</p>
              </div>
            </div>

            {/* The Solution */}
            <div className="gradient-hero rounded-3xl p-8 sm:p-10 shadow-2xl shadow-brand-900/20 relative overflow-hidden noise-overlay">
              <div className="absolute top-0 right-0 w-64 h-64 bg-ember-500/20 blur-3xl rounded-full" />
              <div className="relative z-10">
                <h3 className="font-display text-2xl font-bold text-white mb-4">The Solution</h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  <strong className="text-white font-bold">Accelerated Programs</strong> — intensive, skill-specific courses compressing years of learning into weeks of applied expertise.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why it works */}
        <div className="relative z-10">
          <div className="text-center mb-16">
            <h3 className="font-display text-4xl font-bold text-brand-900">
              Why it works <span className="text-ember-500">!</span>
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: 'Time Efficiency',
                desc: 'Achieve in 4–8 weeks what traditional electives teach in a semester, with 10× the practical application.',
                icon: Clock,
                color: 'from-brand-500 to-brand-700',
              },
              {
                title: 'Industry Validation',
                desc: 'Designed with hiring managers, not just academics. Real-world relevance from day one.',
                icon: Briefcase,
                color: 'from-ember-400 to-ember-600',
              },
              {
                title: 'Portfolio First',
                desc: 'Build a tangible portfolio — GitHub repos, design case studies, business strategies — that is your resume.',
                icon: Code,
                color: 'from-teal-500 to-cyan-600',
              },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 group">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="font-display font-bold text-brand-900 text-xl mb-4">{f.title}</h4>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}








const coursesData = [
  {
    id: 1,
    title: "Gen AI Essentials",
    audience: "Engineering, Math & Commerce students",
    modules: [
      "Wk 1-2: Python for Data Analysis - Pandas & NumPy",
      "Wk 3-4: ML Fundamentals - Regression & Classification",
      "Wk 5-6: Generative AI & Prompt Engineering (GPT APIs)",
      "Wk 7-8: Capstone - predictive model for real business"
    ],
    outcome: "3 deployed ML models"
  },
  {
    id: 2,
    title: "Product Management & Growth",
    audience: "BBA, B.Com & tech-curious students",
    modules: [
      "M 1: Product Lifecycle & Agile Scrum (Jira/Confluence)",
      "M 2: UX Research & Wireframing (Figma)",
      "M 3: Data-Driven Decisions (SQL & A/B Testing)",
      "M 4: Go-to-Market Strategy & Monetization"
    ],
    outcome: "Investor-ready PRD + startup integration"
  },
  {
    id: 3,
    title: "Agentic AI",
    audience: "Build autonomous AI agents from scratch",
    modules: [],
    outcome: "3 deployed autonomous AI agents"
  }
];

function FlagshipCourses() {
  return (
    <section id='flagship-courses' className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Top curve */}
      <div className="absolute top-0 left-0 right-0 -mt-px">
        <svg viewBox="0 0 1440 80" className="w-full fill-white">
          <path d="M0,80 C480,0 960,80 1440,20 V0 H0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* Left Column: Spotlight Graphic */}
          <div className="lg:w-1/3 flex-shrink-0">
            {/* Increased height using min-h-[500px] lg:min-h-[700px] and added flex-col justify-center */}
            <div className="gradient-hero rounded-t-3xl rounded-b-[120px] p-10 lg:p-12 py-24 min-h-[400px] lg:min-h-[650px] flex flex-col justify-center shadow-xl shadow-brand-900/20 sticky top-24">
              <div className="flex items-center gap-2 text-ember-400 font-bold tracking-widest uppercase text-sm mb-6">
                <Sparkles className="w-5 h-5" />
                Program Spotlights
              </div>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-[4rem] font-extrabold text-white leading-[1.1]">
                Our<br />
                Flagship<br />
                Courses
              </h2>
            </div>
          </div>

          {/* Right Column: Course Content - Changed to Grid for Side-by-Side */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {coursesData.map((course) => (
              <div 
                key={course.id} 
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group relative flex flex-col h-full"
              >
                {/* Course Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors leading-tight">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium">
                    {course.audience}
                  </p>
                </div>

                {/* Modules List (flex-grow pushes the outcome down so cards match in height) */}
                <div className="flex-grow">
                  {course.modules.length > 0 && (
                    <ul className="space-y-3 mb-8">
                      {course.modules.map((mod, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-slate-700 font-medium text-sm leading-snug">
                          <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Outcome (Pinned to bottom) */}
                <div className="mt-auto">
                  {/* Divider */}
                  <div className="w-full h-px border-b border-dashed border-slate-300 mb-5"></div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                      <Target className="w-5 h-5 text-[#E65100]" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                        Outcome
                      </span>
                      <span className="text-[#E65100] font-bold text-sm leading-tight block">
                        {course.outcome}
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

const genAIOptions = [
  { id: 1, title: 'Transformer Mastery', description: 'Build and understand transformer architecture, from attention mechanisms to full LLMs.' },
  { id: 2, title: 'LLM Expertise', description: 'Fine-tune, prompt, and deploy LLMs for real-world applications.' },
  { id: 3, title: 'RAG Systems', description: 'Build Retrieval-Augmented Generation systems using vector databases.' },
  { id: 4, title: 'Generative Models', description: 'Understand and work with diffusion models, GANs, and multimodal AI.' },
  { id: 5, title: 'AI Agents', description: 'Create autonomous AI agents that reason and use tools in full, end-to-end structures.' },
  { id: 6, title: 'Full-stack Gen AI', description: 'Deploy production-ready Gen AI applications end-to-end.' },
]


const pythonAIFoundationData = [
  { id: 1, title: 'Python Proficiency', description: 'Write Python programs and use NumPy and visualization libraries confidently.' },
  { id: 2, title: 'ML Fundamentals', description: 'Understand and implement basic machine learning algorithms, including regression, classification, and clustering.' },
  { id: 3, title: 'Neural Network Intuition', description: 'Grasp how deep learning works and build simple neural networks using Keras.' },
  { id: 4, title: 'Gen AI Awareness', description: 'Understand what Generative AI is, how to use it effectively, and its limitation.' },
  { id: 5, title: 'Project Experience', description: 'Complete an end-to-Grid AI project, from initial data collection through to model deployment.' },
  { id: 6, title: 'Ethical AI Thinking', description: 'Recognize fairness issues and apply responsible AI principles to your work.' },
]

// function PythonAIFoundation() {
//   const [index, setIndex] = useState(0)
//   const [visible, setVisible] = useState(3)
//   const len = pythonAIFoundationData.length
//   const containerRef = useRef(null)

//   useEffect(() => {
//     function updateVisible() {
//       const w = window.innerWidth
//       if (w < 640) setVisible(1)
//       else if (w < 1024) setVisible(2)
//       else setVisible(3)
//     }
//     updateVisible()
//     window.addEventListener('resize', updateVisible)
//     return () => window.removeEventListener('resize', updateVisible)
//   }, [])

//   // keep index in bounds when visible changes
//   useEffect(() => {
//     const maxIndex = Math.max(0, len - visible)
//     if (index > maxIndex) setIndex(maxIndex)
//   }, [visible, len])

//   const maxIndex = Math.max(0, len - visible)
//   const prev = () => setIndex(i => Math.max(0, i - 1))
//   const next = () => setIndex(i => Math.min(maxIndex, i + 1))

//   // percent shift per card group
//   const shift = (index * (100 / visible))

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-8">
//           <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-900">Python AI Foundation</h2>
//           <p className="text-slate-500 max-w-2xl mx-auto mt-3">Key learning outcomes for the Python & AI foundation track.</p>
//         </div>

//         <div className="relative py-12" ref={containerRef}>
//           <button onClick={prev} aria-label="Previous" className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/90 hover:bg-white rounded-full shadow-md">
//             ‹
//           </button>

//           <div className="overflow-x-hidden overflow-y-visible">
//             <div className="flex gap-4 transition-transform duration-500" style={{transform: translateX(-${shift}%)}}>
//               {pythonAIFoundationData.map((item, i) => {
//                 const isActive = i >= index && i < index + visible
//                 return (
//                   <div key={item.id} className="flex-shrink-0 px-2" style={{width: ${100 / visible}%}}>
//                     <div className={`relative h-full rounded-2xl p-6 transition-all duration-300 ${isActive ? 'z-10 bg-amber-50 shadow-2xl ring-2 ring-amber-300 scale-105' : 'bg-white shadow-lg ring-1 ring-slate-100 hover:shadow-xl'} `}>
//                       <div className="flex items-center justify-between mb-3">
//                         <h3 className="font-semibold text-lg text-brand-900">{item.title}</h3>
//                         <div className="text-xs text-slate-400">{i+1}/{len}</div>
//                       </div>
//                       <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
//                       <div className="mt-4 flex items-center justify-between">
//                         <div className="text-sm text-slate-500">{isActive ? 'In this module' : 'Overview'}</div>
//                         <button className={`px-3 py-1 rounded-full text-sm font-medium ${isActive ? 'bg-amber-400 text-white' : 'bg-slate-100 text-slate-700'}`}>View</button>
//                       </div>
//                     </div>
//                   </div>
//                 )
//               })}
//             </div>
//           </div>

//           <button onClick={next} aria-label="Next" className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/90 hover:bg-white rounded-full shadow-md">
//             ›
//           </button>

//           <div className="mt-6 flex items-center justify-center gap-3">
//             {Array.from({length: maxIndex + 1}).map((_, i) => (
//               <button key={i} onClick={() => setIndex(i)} aria-label={`Go to ${i+1}} className={w-3 h-3 rounded-full ${i === index ? 'bg-amber-400' : 'bg-slate-300'}`} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }



// function Testimonials() {
//   return (
//     <section className="py-24 bg-slate-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="font-display text-4xl sm:text-5xl font-bold gradient-text mb-4">Transformers & Generative AI</h2>
//           <p className="text-slate-500 max-w-2xl mx-auto">Advanced tracks and hands-on projects to master state-of-the-art Gen AI.</p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {genAIOptions.map(opt => (
//             <div key={opt.id} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
//               <h3 className="font-display text-lg font-semibold text-brand-900 mb-3">{opt.title}</h3>
//               <p className="text-slate-600 text-sm leading-relaxed">{opt.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }





// ─── Landing ─────────────────────────────────────────────────────────────────
export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <Features />
      <Courses />
      <ThreePillars/>
      <FlagshipCourses/>
      <Challenge />
      {/* <Testimonials/> */}
      {/* <PythonAIFoundation/> */}
      <Footer />
    </div>
  )
}
