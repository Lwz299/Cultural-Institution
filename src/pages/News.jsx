import { useState } from 'react'
import { Link } from 'react-router-dom'
import { translations } from '@/lib/i18n'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Calendar, ArrowLeft, User, Eye, Tag } from 'lucide-react'

const News = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'
  
  const [news] = useState([
    {
      id: 1,
      title: isRTL ? "إطلاق مهرجان الثقافة العراقية" : "Launch of Iraqi Culture Festival",
      excerpt: isRTL
        ? "انطلاق فعاليات المهرجان الثقافي السنوي بمشاركة واسعة من المثقفين والأدباء"
        : "The annual cultural festival kicks off with wide participation from intellectuals and writers",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
      date: "2024-01-25",
      category: isRTL ? "فعاليات" : "Events",
      author: isRTL ? "فريق التحرير" : "Editorial Team",
      views: 3200
    },
    {
      id: 2,
      title: isRTL ? "صدور العدد الجديد من المجلة الثقافية" : "New Issue of Cultural Magazine Released",
      excerpt: isRTL
        ? "إصدار جديد من المجلة الثقافية يتضمن مقالات وأبحاث أدبية متنوعة"
        : "New issue of the cultural magazine featuring various literary articles and research",
      image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&q=80",
      date: "2024-01-22",
      category: isRTL ? "إصدارات" : "Publications",
      author: isRTL ? "المجلة الثقافية" : "Cultural Magazine",
      views: 2800
    },
    {
      id: 3,
      title: isRTL ? "ورشة عمل حول النقد الأدبي" : "Workshop on Literary Criticism",
      excerpt: isRTL
        ? "ورشة تدريبية متخصصة في أساليب النقد الأدبي المعاصر"
        : "Specialized training workshop on contemporary literary criticism methods",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80",
      date: "2024-01-18",
      category: isRTL ? "ورش" : "Workshops",
      author: isRTL ? "قسم التدريب" : "Training Department",
      views: 1950
    },
    {
      id: 4,
      title: isRTL ? "لقاء حصري مع الشاعر العراقي الكبير" : "Exclusive Interview with Renowned Iraqi Poet",
      excerpt: isRTL
        ? "حوار خاص مع أحد أبرز الشعراء العراقيين حول تجربته الأدبية"
        : "Special dialogue with one of the most prominent Iraqi poets about his literary experience",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80",
      date: "2024-01-20",
      category: isRTL ? "حوارات" : "Interviews",
      author: isRTL ? "محمد علي" : "Mohammed Ali",
      views: 4500
    },
    {
      id: 5,
      title: isRTL ? "افتتاح معرض الفن التشكيلي العراقي" : "Opening of Iraqi Fine Arts Exhibition",
      excerpt: isRTL
        ? "معرض فني كبير يضم أعمال أكثر من 50 فناناً عراقياً"
        : "Major art exhibition featuring works by more than 50 Iraqi artists",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
      date: "2024-01-17",
      category: isRTL ? "فنون" : "Arts",
      author: isRTL ? "قسم الفنون" : "Arts Department",
      views: 3800
    },
    {
      id: 6,
      title: isRTL ? "إطلاق برنامج المواهب الأدبية الشابة" : "Launch of Young Literary Talents Program",
      excerpt: isRTL
        ? "برنامج جديد لدعم المواهب الأدبية الشابة وتطوير مهاراتها"
        : "New program to support young literary talents and develop their skills",
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&q=80",
      date: "2024-01-15",
      category: isRTL ? "برامج" : "Programs",
      author: isRTL ? "إدارة البرامج" : "Programs Management",
      views: 2100
    },
  ])


  return (
    <div className={cn("min-h-screen py-12 bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className={cn("text-4xl md:text-5xl font-bold mb-4 text-foreground", isRTL ? "font-arabic" : "font-english")}>
            {t.newsTitle}
          </h1>
          <p className={cn("text-muted-foreground text-lg", isRTL && "font-arabic")}>
            {t.latestNews}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <Card key={item.id} className="overflow-hidden hover-lift border-border/50 shadow-elegant bg-white group animate-fade-in-scale" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* Image with Overlay */}
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-white text-xs font-semibold rounded-full shadow-elegant-lg iraqi-accent">
                    <Tag className="w-3 h-3" />
                    {item.category}
                  </span>
                </div>
                {/* Date Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className={cn("flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-xs font-medium rounded-full shadow-elegant", isRTL && "flex-row-reverse")}>
                    <Calendar className="w-3 h-3 text-primary" />
                    <span className="text-foreground">{item.date}</span>
                  </div>
                </div>
              </div>
              
              <CardHeader className="p-6">
                <CardTitle className={cn("text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors", isRTL ? "font-arabic" : "font-english")}>
                  {item.title}
                </CardTitle>
                <CardDescription className={cn("text-sm leading-relaxed line-clamp-3 mb-4", isRTL && "font-arabic")}>
                  {item.excerpt}
                </CardDescription>
                
                {/* Author and Views */}
                <div className={cn("flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border/50", isRTL && "flex-row-reverse")}>
                  <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span>{item.author}</span>
                  </div>
                  <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
                    <Eye className="w-3.5 h-3.5 text-primary" />
                    <span>{item.views.toLocaleString()}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="px-6 pb-6">
                <Button className="w-full gradient-primary text-white hover:opacity-90 transition-opacity shadow-elegant" asChild>
                  <Link to={`/news/${item.id}`}>
                    {t.readMore}
                    {isRTL ? (
                      <ArrowLeft className="w-4 h-4 mr-2" />
                    ) : (
                      <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                    )}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default News

