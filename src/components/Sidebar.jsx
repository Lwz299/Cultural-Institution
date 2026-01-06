import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, FileText, Image, Video, Newspaper, Activity, Archive, Info } from 'lucide-react'
import { translations } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const Sidebar = ({ lang, isOpen, setIsOpen }) => {
  const location = useLocation()
  const t = translations[lang]
  const isRTL = lang === 'ar'

  const menuItems = [
    { path: '/', icon: Home, label: t.home },
    { path: '/articles', icon: FileText, label: t.articles },
    { path: '/images', icon: Image, label: t.images },
    { path: '/videos', icon: Video, label: t.videos },
    { path: '/news', icon: Newspaper, label: t.news },
    { path: '/activities', icon: Activity, label: t.activities },
    { path: '/archive', icon: Archive, label: t.archive },
    { path: '/about', icon: Info, label: t.about },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 h-full bg-white border-r border-border/40 shadow-elegant-lg z-50 transition-transform duration-300 ease-in-out",
          isRTL ? "right-0" : "left-0",
          isOpen ? "translate-x-0" : isRTL ? "translate-x-full" : "-translate-x-full",
          "lg:translate-x-0 lg:static lg:z-auto w-72"
        )}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border/40 bg-gradient-to-r from-primary/5 to-transparent">
            <h2 className={cn("text-xl font-bold text-foreground", isRTL ? "font-arabic" : "font-english")}>
              {isRTL ? "القائمة" : "Menu"}
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200",
                    isRTL ? "flex-row-reverse" : "",
                    isActive
                      ? "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-elegant iraqi-accent"
                      : "hover:bg-iraqi-red-light hover:text-primary text-foreground"
                  )}
                >
                  <Icon className={cn("w-5 h-5", isActive && "scale-110")} />
                  <span className={cn("font-medium", isRTL ? "font-arabic" : "font-english")}>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border/40 bg-white">
            <p className={cn("text-xs text-muted-foreground text-center", isRTL && "font-arabic")}>
              {t.allRightsReserved}
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar

