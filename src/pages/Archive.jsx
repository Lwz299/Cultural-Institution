import { useState } from 'react'
import { translations } from '@/lib/i18n'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { 
  Calendar, 
  FileText, 
  Image, 
  Video, 
  Folder, 
  ChevronRight, 
  ChevronDown,
  FolderOpen,
  Clock
} from 'lucide-react'

const Archive = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'
  
  // Arabic and English month names
  const monthNames = {
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  }

  // Generate archive data structure
  const generateArchiveData = () => {
    const years = [2024, 2023, 2022]
    const archive = {}
    
    years.forEach(year => {
      archive[year] = {}
      for (let month = 1; month <= 12; month++) {
        archive[year][month] = {}
        
        // Generate days for each month (simplified - 10 days per month for demo)
        const daysInMonth = 10
        for (let day = 1; day <= daysInMonth; day++) {
          archive[year][month][day] = {
            articles: Math.floor(Math.random() * 5) + 1,
            images: Math.floor(Math.random() * 10) + 2,
            videos: Math.floor(Math.random() * 3),
            news: Math.floor(Math.random() * 4) + 1
          }
        }
      }
    })
    
    return archive
  }

  const [archiveData] = useState(() => {
    try {
      return generateArchiveData()
    } catch (error) {
      console.error('Error generating archive data:', error)
      return {}
    }
  })
  const [expandedYears, setExpandedYears] = useState({})
  const [expandedMonths, setExpandedMonths] = useState({})
  const [expandedDays, setExpandedDays] = useState({})

  const toggleYear = (year) => {
    setExpandedYears(prev => ({
      ...prev,
      [year]: !prev[year]
    }))
  }

  const toggleMonth = (year, month) => {
    const key = `${year}-${month}`
    setExpandedMonths(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const toggleDay = (year, month, day) => {
    const key = `${year}-${month}-${day}`
    setExpandedDays(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const getTotalForYear = (year) => {
    let total = { articles: 0, images: 0, videos: 0, news: 0 }
    Object.values(archiveData[year] || {}).forEach(month => {
      Object.values(month).forEach(day => {
        total.articles += day.articles
        total.images += day.images
        total.videos += day.videos
        total.news += day.news
      })
    })
    return total
  }

  const getTotalForMonth = (year, month) => {
    let total = { articles: 0, images: 0, videos: 0, news: 0 }
    Object.values(archiveData[year]?.[month] || {}).forEach(day => {
      total.articles += day.articles
      total.images += day.images
      total.videos += day.videos
      total.news += day.news
    })
    return total
  }


  if (!archiveData || Object.keys(archiveData).length === 0) {
    return (
      <div className={cn("min-h-screen py-12 bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h1 className={cn("text-4xl md:text-5xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
              {t.archive}
            </h1>
            <p className={cn("text-muted-foreground text-lg", isRTL && "font-arabic")}>
              {isRTL ? "تصفح أرشيف المؤسسة المنظم حسب السنوات والأشهر والأيام" : "Browse the foundation's archive organized by years, months, and days"}
            </p>
          </div>
          <Card className="border-border/50 shadow-elegant bg-white p-12 text-center max-w-5xl mx-auto">
            <p className={cn("text-muted-foreground text-lg", isRTL && "font-arabic")}>
              {isRTL ? "لا توجد بيانات في الأرشيف" : "No archive data available"}
            </p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("min-h-screen py-12 bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className={cn("text-4xl md:text-5xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
            {t.archive}
          </h1>
          <p className={cn("text-muted-foreground text-lg", isRTL && "font-arabic")}>
            {isRTL ? "تصفح أرشيف المؤسسة المنظم حسب السنوات والأشهر والأيام" : "Browse the foundation's archive organized by years, months, and days"}
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-4">
          {Object.keys(archiveData).sort((a, b) => parseInt(b) - parseInt(a)).map((year, yearIndex) => {
            const yearExpanded = expandedYears[year]
            const yearTotal = getTotalForYear(year)
            const totalItems = yearTotal.articles + yearTotal.images + yearTotal.videos + yearTotal.news

            return (
              <Card key={year} className="border-border/50 shadow-elegant bg-white overflow-hidden animate-fade-in-scale" style={{ animationDelay: `${yearIndex * 0.15}s` }}>
                  {/* Year Header */}
                  <div
                    className="p-6 cursor-pointer hover:bg-iraqi-red-light/30 transition-colors"
                    onClick={() => toggleYear(year)}
                  >
                  <div className={cn("flex items-center justify-between", isRTL && "flex-row-reverse")}>
                    <div className={cn("flex items-center gap-4", isRTL && "flex-row-reverse")}>
                      <div className="w-12 h-12 rounded-xl bg-iraqi-red-light flex items-center justify-center">
                        {yearExpanded ? (
                          <FolderOpen className="w-6 h-6 text-primary" />
                        ) : (
                          <Folder className="w-6 h-6 text-primary" />
                        )}
                      </div>
                      <div>
                        <h2 className={cn("text-2xl font-bold text-primary", isRTL ? "font-arabic" : "font-english")}>
                          {year}
                        </h2>
                        <div className={cn("flex items-center gap-4 text-sm text-muted-foreground mt-1", isRTL && "flex-row-reverse")}>
                          <span className="flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            {yearTotal.articles} {isRTL ? "مقال" : "articles"}
                          </span>
                          <span className="flex items-center gap-1">
                            <Image className="w-4 h-4" />
                            {yearTotal.images} {isRTL ? "صورة" : "images"}
                          </span>
                          <span className="flex items-center gap-1">
                            <Video className="w-4 h-4" />
                            {yearTotal.videos} {isRTL ? "فيديو" : "videos"}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {yearTotal.news} {isRTL ? "خبر" : "news"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-primary bg-iraqi-red-light px-3 py-1 rounded-full">
                        {totalItems} {isRTL ? "عنصر" : "items"}
                      </span>
                      {yearExpanded ? (
                        <ChevronDown className="w-5 h-5 text-primary" />
                      ) : (
                        <ChevronRight className={cn("w-5 h-5 text-primary", isRTL && "rotate-180")} />
                      )}
                    </div>
                  </div>
                </div>

                  {/* Months */}
                  {yearExpanded && archiveData[year] && (
                    <div className="border-t border-border/50 bg-muted/20">
                      {Object.keys(archiveData[year]).sort((a, b) => parseInt(b) - parseInt(a)).map((month) => {
                        const monthKey = `${year}-${month}`
                        const monthExpanded = expandedMonths[monthKey]
                        const monthTotal = getTotalForMonth(year, month)
                        const monthTotalItems = monthTotal.articles + monthTotal.images + monthTotal.videos + monthTotal.news
                        const monthName = monthNames[lang][parseInt(month) - 1]

                        return (
                          <div key={month} className="border-b border-border/30 last:border-b-0">
                            {/* Month Header */}
                            <div
                              className="p-5 pl-8 cursor-pointer hover:bg-white/50 transition-colors"
                              onClick={() => toggleMonth(year, month)}
                            >
                              <div className={cn("flex items-center justify-between", isRTL && "flex-row-reverse")}>
                                <div className={cn("flex items-center gap-3", isRTL && "flex-row-reverse")}>
                                  <div className="w-10 h-10 rounded-lg bg-iraqi-green-light flex items-center justify-center">
                                    {monthExpanded ? (
                                      <FolderOpen className="w-5 h-5 text-accent" />
                                    ) : (
                                      <Folder className="w-5 h-5 text-accent" />
                                    )}
                                  </div>
                                  <div>
                                    <h3 className={cn("text-lg font-semibold text-foreground", isRTL ? "font-arabic" : "font-english")}>
                                      {monthName} {month}
                                    </h3>
                                    <div className={cn("flex items-center gap-3 text-xs text-muted-foreground mt-0.5", isRTL && "flex-row-reverse")}>
                                      <span>{monthTotal.articles} {isRTL ? "مقال" : "articles"}</span>
                                      <span>{monthTotal.images} {isRTL ? "صورة" : "images"}</span>
                                      <span>{monthTotal.videos} {isRTL ? "فيديو" : "videos"}</span>
                                      <span>{monthTotal.news} {isRTL ? "خبر" : "news"}</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-medium text-accent bg-iraqi-green-light px-2 py-1 rounded-full">
                                    {monthTotalItems} {isRTL ? "عنصر" : "items"}
                                  </span>
                                  {monthExpanded ? (
                                    <ChevronDown className="w-4 h-4 text-accent" />
                                  ) : (
                                    <ChevronRight className={cn("w-4 h-4 text-accent", isRTL && "rotate-180")} />
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Days */}
                            {monthExpanded && archiveData[year] && archiveData[year][month] && (
                              <div className="bg-white/50">
                                {Object.keys(archiveData[year][month]).sort((a, b) => parseInt(b) - parseInt(a)).map((day) => {
                                  const dayKey = `${year}-${month}-${day}`
                                  const dayExpanded = expandedDays[dayKey]
                                  const dayData = archiveData[year][month][day]
                                  const dayTotal = dayData.articles + dayData.images + dayData.videos + dayData.news
                                  const date = new Date(year, parseInt(month) - 1, parseInt(day))
                                  const dayName = isRTL 
                                    ? ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][date.getDay()]
                                    : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][date.getDay()]

                                  return (
                                    <div key={day} className="border-b border-border/20 last:border-b-0">
                                      {/* Day Header */}
                                      <div
                                        className="p-4 pl-12 cursor-pointer hover:bg-iraqi-gold-light/30 transition-colors"
                                        onClick={() => toggleDay(year, month, day)}
                                      >
                                        <div className={cn("flex items-center justify-between", isRTL && "flex-row-reverse")}>
                                          <div className={cn("flex items-center gap-3", isRTL && "flex-row-reverse")}>
                                            <div className="w-8 h-8 rounded-md bg-iraqi-gold-light flex items-center justify-center">
                                              <Calendar className="w-4 h-4 text-iraqi-gold" />
                                            </div>
                                            <div>
                                              <h4 className={cn("text-base font-medium text-foreground", isRTL ? "font-arabic" : "font-english")}>
                                                {day} {monthName} - {dayName}
                                              </h4>
                                              <div className={cn("flex items-center gap-3 text-xs text-muted-foreground mt-0.5", isRTL && "flex-row-reverse")}>
                                                {dayData.articles > 0 && (
                                                  <span className="flex items-center gap-1">
                                                    <FileText className="w-3 h-3 text-primary" />
                                                    {dayData.articles}
                                                  </span>
                                                )}
                                                {dayData.images > 0 && (
                                                  <span className="flex items-center gap-1">
                                                    <Image className="w-3 h-3 text-accent" />
                                                    {dayData.images}
                                                  </span>
                                                )}
                                                {dayData.videos > 0 && (
                                                  <span className="flex items-center gap-1">
                                                    <Video className="w-3 h-3 text-primary" />
                                                    {dayData.videos}
                                                  </span>
                                                )}
                                                {dayData.news > 0 && (
                                                  <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3 text-muted-foreground" />
                                                    {dayData.news}
                                                  </span>
                                                )}
                                              </div>
                                            </div>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <span className="text-xs font-medium text-iraqi-gold bg-iraqi-gold-light px-2 py-1 rounded-full">
                                              {dayTotal} {isRTL ? "عنصر" : "items"}
                                            </span>
                                            {dayExpanded ? (
                                              <ChevronDown className="w-4 h-4 text-iraqi-gold" />
                                            ) : (
                                              <ChevronRight className={cn("w-4 h-4 text-iraqi-gold", isRTL && "rotate-180")} />
                                            )}
                                          </div>
                                        </div>
                                      </div>

                                      {/* Day Content */}
                                      {dayExpanded && (
                                        <CardContent className="p-4 pl-16 bg-white/80">
                                          <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-4", isRTL && "font-arabic")}>
                                            {dayData.articles > 0 && (
                                              <div className="flex items-center gap-2 p-3 bg-iraqi-red-light rounded-lg hover:bg-primary hover:text-white transition-colors cursor-pointer group">
                                                <FileText className="w-5 h-5 text-primary group-hover:text-white" />
                                                <div>
                                                  <div className="font-semibold text-sm">{dayData.articles}</div>
                                                  <div className="text-xs text-muted-foreground group-hover:text-white/80">
                                                    {isRTL ? "مقال" : "Articles"}
                                                  </div>
                                                </div>
                                              </div>
                                            )}
                                            {dayData.images > 0 && (
                                              <div className="flex items-center gap-2 p-3 bg-iraqi-green-light rounded-lg hover:bg-accent hover:text-white transition-colors cursor-pointer group">
                                                <Image className="w-5 h-5 text-accent group-hover:text-white" />
                                                <div>
                                                  <div className="font-semibold text-sm">{dayData.images}</div>
                                                  <div className="text-xs text-muted-foreground group-hover:text-white/80">
                                                    {isRTL ? "صورة" : "Images"}
                                                  </div>
                                                </div>
                                              </div>
                                            )}
                                            {dayData.videos > 0 && (
                                              <div className="flex items-center gap-2 p-3 bg-iraqi-red-light rounded-lg hover:bg-primary hover:text-white transition-colors cursor-pointer group">
                                                <Video className="w-5 h-5 text-primary group-hover:text-white" />
                                                <div>
                                                  <div className="font-semibold text-sm">{dayData.videos}</div>
                                                  <div className="text-xs text-muted-foreground group-hover:text-white/80">
                                                    {isRTL ? "فيديو" : "Videos"}
                                                  </div>
                                                </div>
                                              </div>
                                            )}
                                            {dayData.news > 0 && (
                                              <div className="flex items-center gap-2 p-3 bg-iraqi-gold-light rounded-lg hover:bg-iraqi-gold hover:text-white transition-colors cursor-pointer group">
                                                <Clock className="w-5 h-5 text-iraqi-gold group-hover:text-white" />
                                                <div>
                                                  <div className="font-semibold text-sm">{dayData.news}</div>
                                                  <div className="text-xs text-muted-foreground group-hover:text-white/80">
                                                    {isRTL ? "خبر" : "News"}
                                                  </div>
                                                </div>
                                              </div>
                                            )}
                                          </div>
                                        </CardContent>
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </Card>
              )
            })}
        </div>
      </div>
    </div>
  )
}

export default Archive
