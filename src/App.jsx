import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { getDirection } from '@/lib/i18n'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import Articles from '@/pages/Articles'
import Images from '@/pages/Images'
import Videos from '@/pages/Videos'
import News from '@/pages/News'
import Activities from '@/pages/Activities'
import Archive from '@/pages/Archive'
import About from '@/pages/About'
import './App.css'

function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('language')
    return saved || 'ar'
  })
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    // Update document direction and language
    const direction = getDirection(lang)
    document.documentElement.dir = direction
    document.documentElement.lang = lang
    localStorage.setItem('language', lang)
  }, [lang])

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col" dir={getDirection(lang)}>
        <Header lang={lang} setLang={setLang} setIsSidebarOpen={setIsSidebarOpen} />
        <div className="flex flex-1">
          <Sidebar lang={lang} isOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
          <main className="flex-1 overflow-x-hidden">
            <Routes>
              <Route path="/" element={<Home lang={lang} />} />
              <Route path="/articles" element={<Articles lang={lang} />} />
              <Route path="/images" element={<Images lang={lang} />} />
              <Route path="/videos" element={<Videos lang={lang} />} />
              <Route path="/news" element={<News lang={lang} />} />
              <Route path="/activities" element={<Activities lang={lang} />} />
              <Route path="/archive" element={<Archive lang={lang} />} />
              <Route path="/about" element={<About lang={lang} />} />
            </Routes>
          </main>
        </div>
        <Footer lang={lang} />
      </div>
    </BrowserRouter>
  )
}

export default App
