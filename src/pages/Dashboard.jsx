import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BookOpen, LayoutDashboard, GraduationCap, TrendingUp, Settings,
  Bell, Search, ChevronDown, LogOut, Star, Play, CheckCircle,
  Clock, Award, Flame, ArrowUp, MoreVertical, Target, Calendar,
  Users, Zap, ChevronRight, Menu, X
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: GraduationCap, label: 'Courses' },
  { icon: TrendingUp, label: 'Progress' },
  { icon: Settings, label: 'Settings' },
]

const stats = [
  { label: 'Enrolled Courses', value: '8', change: '+2 this month', icon: BookOpen, color: 'from-brand-500 to-brand-700', trend: 'up' },
  { label: 'Avg Progress', value: '72%', change: '+5% this week', icon: TrendingUp, color: 'from-ember-400 to-ember-600', trend: 'up' },
  { label: 'Completed', value: '3', change: '1 this month', icon: Award, color: 'from-teal-500 to-cyan-600', trend: 'up' },
  { label: 'Study Streak', value: '14d', change: 'Personal best!', icon: Flame, color: 'from-rose-500 to-pink-600', trend: 'up' },
]

const recentCourses = [
  { title: 'Advanced Mechanics & Waves', subject: 'Physics', progress: 78, color: 'from-brand-500 to-brand-700', icon: '⚡', nextLesson: 'Wave Optics — Ch. 8', time: '45 min left' },
  { title: 'Organic Chemistry Mastery', subject: 'Chemistry', progress: 55, color: 'from-green-500 to-teal-600', icon: '🧪', nextLesson: 'Aldehyde Reactions', time: '1h 20 min left' },
  { title: 'Integral Calculus', subject: 'Mathematics', progress: 90, color: 'from-ember-400 to-rose-500', icon: '∫', nextLesson: 'Series & Sequences', time: '30 min left' },
  { title: 'Logical Reasoning Pro', subject: 'Reasoning', progress: 42, color: 'from-violet-500 to-purple-700', icon: '🧠', nextLesson: 'Syllogisms', time: '2h left' },
]

const upcomingTests = [
  { title: 'Physics Mock Test 3', date: 'Today, 6:00 PM', badge: 'Today', color: 'bg-ember-100 text-ember-700' },
  { title: 'Chemistry Chapter Quiz', date: 'Tomorrow, 4:00 PM', badge: 'Tomorrow', color: 'bg-brand-100 text-brand-700' },
  { title: 'JEE Full Syllabus Test', date: 'Jun 28, 10:00 AM', badge: 'Upcoming', color: 'bg-slate-100 text-slate-600' },
]

// Fake bar chart data
const chartData = [
  { day: 'Mon', score: 65 }, { day: 'Tue', score: 72 }, { day: 'Wed', score: 68 },
  { day: 'Thu', score: 80 }, { day: 'Fri', score: 75 }, { day: 'Sat', score: 88 }, { day: 'Sun', score: 82 },
]

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Dashboard')
  const navigate = useNavigate()

  const maxScore = Math.max(...chartData.map(d => d.score))

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-body  text-center">
      Dashboard
    </div>
  )
}
