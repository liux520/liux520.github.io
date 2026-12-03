'use client'

import { useEffect, useState } from 'react'
import { Award, BookOpen, GraduationCap, Menu, Newspaper, Sparkles, User, Users } from 'lucide-react'

const navItems = [
  { name: 'Profile', icon: User, href: '#profile' },
  { name: 'News', icon: Newspaper, href: '#news' },
  { name: 'Publications', icon: BookOpen, href: '#publications' },
  { name: 'Honors', icon: Award, href: '#honors' },
  { name: 'Communications', icon: Users, href: '#communications' },
  { name: 'Education', icon: GraduationCap, href: '#education' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('profile')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { threshold: 0.3 })
    navItems.forEach(item => {
      const section = document.getElementById(item.href.slice(1))
      if (section) observer.observe(section)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <nav aria-label="Main navigation" className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'
    }`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className={`flex items-center gap-2 text-xl font-bold ${isScrolled ? 'text-gradient' : 'text-white'}`}>
          <Sparkles className={`h-6 w-6 ${isScrolled ? 'text-primary-500' : 'text-primary-300'}`} />Research Portfolio
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(item => (
            <a key={item.name} href={item.href}
              aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === item.href.slice(1)
                  ? 'bg-primary-600 text-white shadow-lg'
                  : isScrolled
                    ? 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}>
              <item.icon className="h-4 w-4" />{item.name}
            </a>
          ))}
        </div>
        <details className="group relative lg:hidden">
          <summary aria-label="Open navigation menu"
            className={`cursor-pointer list-none rounded-lg p-2 focus-visible:ring-2 focus-visible:ring-primary-400 ${isScrolled ? 'text-primary-500' : 'text-white'}`}>
            <Menu className="h-6 w-6" />
          </summary>
          <div className="glass absolute right-0 top-full mt-2 w-64 rounded-xl p-2 shadow-lg">
            {navItems.map(item => (
              <a key={item.name} href={item.href}
                onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-700 hover:bg-primary-50 dark:text-slate-200 dark:hover:bg-slate-800">
                <item.icon className="h-4 w-4" />{item.name}
              </a>
            ))}
          </div>
        </details>
      </div>
    </nav>
  )
}
