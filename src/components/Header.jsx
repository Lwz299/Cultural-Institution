import { useState } from 'react'
import { Menu, Globe, Search } from 'lucide-react'
import { translations } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const Header = ({ lang, setLang, setIsSidebarOpen }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'

  const toggleLanguage = () => {
    setLang(lang === 'ar' ? 'en' : 'ar')
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full border-b border-border/40 bg-white shadow-elegant"
      )}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden p-2.5 hover:bg-accent rounded-lg transition-colors"
        >
          <Menu className="w-6 h-6 text-foreground" />
        </button>

        {/* Logo */}
        <div className={cn("flex items-center gap-3", isRTL && "flex-row-reverse")}>
          <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center shadow-elegant-lg">
            <span className="text-white font-bold text-xl">{isRTL ? "م" : "C"}</span>
          </div>
          <h1 className={cn("text-2xl font-bold text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
            {isRTL ? "المؤسسة الثقافية" : "Cultural Foundation"}
          </h1>
        </div>

        {/* Search & Language */}
        <div className={cn("flex items-center gap-3", isRTL && "flex-row-reverse")}>
          <Button variant="ghost" size="icon" className="hidden md:flex hover:bg-accent/50 rounded-lg">
            <Search className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className={cn("gap-2 hover:bg-primary/10 hover:text-primary rounded-lg transition-all", isRTL && "font-arabic")}
          >
            <Globe className="w-4 h-4" />
            <span className="font-medium">{lang === 'ar' ? 'EN' : 'AR'}</span>
          </Button>
          <Button className="gradient-primary text-white hover:opacity-90 transition-opacity shadow-elegant hidden md:flex">
            {isRTL ? "انضم إلينا" : "Join Us"}
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Header

