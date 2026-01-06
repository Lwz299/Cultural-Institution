import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { translations } from '@/lib/i18n'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Calendar, User, ArrowLeft, Eye, Tag } from 'lucide-react'

const Articles = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'
  const [articles] = useState([
    {
      id: 1,
      title: isRTL ? "فن الشعر العربي الحديث" : "Modern Arabic Poetry Art",
      excerpt: isRTL 
        ? "استكشاف تطور الشعر العربي في العصر الحديث وأبرز التيارات الأدبية"
        : "Exploring the evolution of Arabic poetry in modern times and prominent literary movements",
      author: isRTL ? "أحمد محمد" : "Ahmed Mohammed",
      date: "2024-01-15",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
      category: isRTL ? "أدب" : "Literature",
      views: 1250
    },
    {
      id: 2,
      title: isRTL ? "الرواية العراقية المعاصرة" : "Contemporary Iraqi Novel",
      excerpt: isRTL
        ? "تحليل للرواية العراقية وأهم المؤلفين والمواضيع المطروحة"
        : "Analysis of the Iraqi novel and its most important authors and themes",
      author: isRTL ? "فاطمة علي" : "Fatima Ali",
      date: "2024-01-10",
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&q=80",
      category: isRTL ? "نقد أدبي" : "Literary Criticism",
      views: 980
    },
    {
      id: 3,
      title: isRTL ? "النقد الأدبي في القرن الحادي والعشرين" : "Literary Criticism in the 21st Century",
      excerpt: isRTL
        ? "دراسة حول تطور النقد الأدبي وأساليبه الحديثة"
        : "A study on the evolution of literary criticism and its modern methods",
      author: isRTL ? "خالد حسن" : "Khalid Hassan",
      date: "2024-01-05",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80",
      category: isRTL ? "نقد" : "Criticism",
      views: 750
    },
    {
      id: 4,
      title: isRTL ? "الترجمة الأدبية: جسر بين الثقافات" : "Literary Translation: A Bridge Between Cultures",
      excerpt: isRTL
        ? "دور الترجمة الأدبية في نقل الثقافات والآداب بين الشعوب"
        : "The role of literary translation in transferring cultures and literatures between peoples",
      author: isRTL ? "سارة أحمد" : "Sara Ahmed",
      date: "2024-01-20",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80",
      category: isRTL ? "ترجمة" : "Translation",
      views: 1100
    },
    {
      id: 5,
      title: isRTL ? "المسرح العراقي: من الماضي إلى الحاضر" : "Iraqi Theater: From Past to Present",
      excerpt: isRTL
        ? "رحلة عبر تاريخ المسرح العراقي وتطوره عبر العصور"
        : "A journey through the history of Iraqi theater and its evolution through the ages",
      author: isRTL ? "علي كريم" : "Ali Karim",
      date: "2024-01-18",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
      category: isRTL ? "مسرح" : "Theater",
      views: 890
    },
    {
      id: 6,
      title: isRTL ? "الرواية النسوية في الأدب العربي" : "Feminist Novel in Arabic Literature",
      excerpt: isRTL
        ? "تحليل للرواية النسوية وأهم الكاتبات العربيات"
        : "Analysis of the feminist novel and the most important Arab women writers",
      author: isRTL ? "ليلى محمود" : "Layla Mahmoud",
      date: "2024-01-12",
      image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&q=80",
      category: isRTL ? "أدب نسوي" : "Feminist Literature",
      views: 1450
    },
  ])


  return (
    <div className={cn("min-h-screen py-12 bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className={cn("text-4xl md:text-5xl font-bold mb-4 gradient-text", isRTL ? "font-arabic" : "font-english")}>
            {t.articlesTitle}
          </h1>
          <p className={cn("text-muted-foreground text-lg", isRTL && "font-arabic")}>
            {t.latestArticles}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <Card key={article.id} className="overflow-hidden hover-lift border-border/50 shadow-elegant bg-white group animate-fade-in-scale" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* Image with Beautiful Overlay */}
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* Category Badge on Image */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white text-xs font-semibold rounded-full shadow-elegant-lg iraqi-accent">
                    <Tag className="w-3.5 h-3.5" />
                    {article.category}
                  </span>
                </div>
                {/* Title Overlay on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/90 to-transparent">
                  <h3 className={cn("text-white font-bold text-lg line-clamp-2", isRTL ? "font-arabic" : "font-english")}>
                    {article.title}
                  </h3>
                </div>
              </div>
              
              <CardHeader className="p-6">
                <CardTitle className={cn("text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors", isRTL ? "font-arabic" : "font-english")}>
                  {article.title}
                </CardTitle>
                <CardDescription className={cn("text-sm leading-relaxed line-clamp-3 mb-4", isRTL && "font-arabic")}>
                  {article.excerpt}
                </CardDescription>
                
                {/* Author, Date, Views */}
                <div className={cn("flex items-center gap-4 text-xs text-muted-foreground pt-4 border-t border-border/50 flex-wrap", isRTL && "flex-row-reverse")}>
                  <div className={cn("flex items-center gap-2 px-2 py-1 bg-iraqi-red-light rounded-lg", isRTL && "flex-row-reverse")}>
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span className="font-medium">{article.author}</span>
                  </div>
                  <div className={cn("flex items-center gap-2 px-2 py-1 bg-iraqi-red-light rounded-lg", isRTL && "flex-row-reverse")}>
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span className="font-medium">{article.date}</span>
                  </div>
                  <div className={cn("flex items-center gap-2 px-2 py-1 bg-iraqi-red-light rounded-lg", isRTL && "flex-row-reverse")}>
                    <Eye className="w-3.5 h-3.5 text-primary" />
                    <span className="font-medium">{article.views.toLocaleString()}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="px-6 pb-6">
                <Button className="w-full gradient-primary text-white hover:opacity-90 transition-opacity shadow-elegant" asChild>
                  <Link to={`/articles/${article.id}`}>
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

export default Articles

