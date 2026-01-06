import { Link } from 'react-router-dom'
import { translations } from '@/lib/i18n'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { FileText, Image, Video, Newspaper, ArrowLeft } from 'lucide-react'

const Home = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'

  const features = [
    {
      icon: FileText,
      title: t.articles,
      description: isRTL ? "اقرأ أحدث المقالات الأدبية والثقافية" : "Read the latest literary and cultural articles",
      link: "/articles",
      color: "text-primary",
      count: "150+"
    },
    {
      icon: Image,
      title: t.images,
      description: isRTL ? "تصفح معرض الصور الفنية والثقافية" : "Browse the artistic and cultural image gallery",
      link: "/images",
      color: "text-primary",
      count: "500+"
    },
    {
      icon: Video,
      title: t.videos,
      description: isRTL ? "شاهد الفيديوهات الثقافية والأدبية" : "Watch cultural and literary videos",
      link: "/videos",
      color: "text-primary",
      count: "80+"
    },
    {
      icon: Newspaper,
      title: t.news,
      description: isRTL ? "تابع آخر الأخبار والفعاليات" : "Follow the latest news and events",
      link: "/news",
      color: "text-primary",
      count: "200+"
    },
  ]

  const stats = [
    { number: "5000+", label: isRTL ? "متابع" : "Followers" },
    { number: "150+", label: isRTL ? "مقال" : "Articles" },
    { number: "50+", label: isRTL ? "فعالية" : "Events" },
    { number: "100+", label: isRTL ? "كاتب" : "Writers" },
  ]

  const whyChooseUs = [
    {
      title: isRTL ? "محتوى عالي الجودة" : "High-Quality Content",
      description: isRTL ? "نقدم محتوى ثقافي وأدبي عالي الجودة من كبار الكتّاب والمفكرين" : "We provide high-quality cultural and literary content from renowned writers and thinkers",
      icon: "✨"
    },
    {
      title: isRTL ? "مجتمع نشط" : "Active Community",
      description: isRTL ? "انضم إلى مجتمع من المثقفين والأدباء والمهتمين بالثقافة" : "Join a community of intellectuals, writers, and culture enthusiasts",
      icon: "👥"
    },
    {
      title: isRTL ? "فعاليات متنوعة" : "Diverse Events",
      description: isRTL ? "نظم فعاليات ثقافية وأدبية متنوعة على مدار السنة" : "Organize diverse cultural and literary events throughout the year",
      icon: "🎭"
    },
    {
      title: isRTL ? "دعم المبدعين" : "Support Creators",
      description: isRTL ? "ندعم المبدعين والكتّاب الجدد ونوفر منصة لعرض أعمالهم" : "We support creators and new writers, providing a platform to showcase their work",
      icon: "📚"
    },
  ]

  return (
    <div className={cn("min-h-screen bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumbs */}
          <div className={cn("text-sm text-muted-foreground mb-8 animate-fade-in-up", isRTL && "text-right")}>
            {isRTL ? "الرئيسية / عن المؤسسة" : "Home / About Us"}
          </div>
          
          <div className={cn("max-w-4xl animate-fade-in-up", isRTL ? "mr-auto" : "ml-auto")}>
            <h1 className={cn("text-4xl md:text-6xl font-bold mb-6 text-primary leading-tight iraqi-title animate-fade-in-up", isRTL ? "font-arabic text-right" : "font-english text-left")}>
              {isRTL 
                ? "مهمتنا: جعل الثقافة والأدب في متناول الجميع"
                : "Our Mission: To Make Culture And Literature Accessible To All"}
            </h1>
            <p className={cn("text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in-up", isRTL && "text-right font-arabic")}>
              {isRTL
                ? "ابدأ رحلتك الثقافية مع مؤسستنا، حيث نوفر أساساً قوياً للتقدم وندفع نجاحك إلى آفاق جديدة. نحن ملتزمون بنشر الثقافة والأدب والفنون في جميع أنحاء العالم."
                : "Begin your cultural journey with our foundation, where we provide a strong foundation for advancement and propel your success to new heights. We are committed to spreading culture, literature and arts around the world."}
            </p>
            
            {/* Image Gallery */}
            <div className="grid grid-cols-3 gap-4 mb-8 animate-fade-in-up">
              <div className="aspect-square overflow-hidden rounded-lg shadow-elegant hover:shadow-elegant-lg transition-shadow">
                <img 
                  src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80" 
                  alt={isRTL ? "كتب عربية" : "Arabic Books"} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-lg shadow-elegant hover:shadow-elegant-lg transition-shadow">
                <img 
                  src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80" 
                  alt={isRTL ? "مكتبة ثقافية" : "Cultural Library"} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-lg shadow-elegant hover:shadow-elegant-lg transition-shadow">
                <img 
                  src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&q=80" 
                  alt={isRTL ? "قراءة أدبية" : "Literary Reading"} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Location Indicators */}
            <div className={cn("flex items-center gap-6 mb-8 flex-wrap animate-fade-in-up", isRTL && "flex-row-reverse")}>
              <div className="flex items-center gap-2 px-4 py-2 bg-iraqi-red-light rounded-lg hover:bg-primary hover:text-white transition-all cursor-pointer group">
                <div className="w-3 h-3 rounded-full bg-primary group-hover:bg-white transition-colors"></div>
                <span className="text-sm font-medium">{isRTL ? "بغداد" : "Baghdad"}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-iraqi-green-light rounded-lg hover:bg-accent hover:text-white transition-all cursor-pointer group">
                <div className="w-3 h-3 rounded-full bg-accent group-hover:bg-white transition-colors"></div>
                <span className="text-sm font-medium">{isRTL ? "البصرة" : "Basra"}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-iraqi-gold-light rounded-lg hover:bg-iraqi-gold hover:text-white transition-all cursor-pointer group">
                <div className="w-3 h-3 rounded-full bg-iraqi-gold group-hover:bg-white transition-colors"></div>
                <span className="text-sm font-medium">{isRTL ? "عالمياً" : "Worldwide"}</span>
              </div>
            </div>

            <p className={cn("text-muted-foreground leading-relaxed animate-fade-in-up", isRTL && "text-right font-arabic")}>
              {isRTL
                ? "المؤسسة الثقافية هي مؤسسة معتمدة تقدم برامج ثقافية وأدبية عالية الجودة. نحن ملتزمون بتقديم تعليم ثقافي متميز."
                : "The Cultural Foundation is an accredited institution offering high-quality cultural and literary programs. We are committed to delivering exceptional cultural education."}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-iraqi-warm iraqi-pattern">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={cn("text-4xl md:text-5xl font-bold text-primary mb-2", isRTL ? "font-arabic" : "font-english")}>
                  {stat.number}
                </div>
                <div className={cn("text-muted-foreground font-medium", isRTL && "font-arabic")}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className={cn("text-4xl md:text-5xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
              {isRTL ? "لماذا تختار المؤسسة الثقافية؟" : "Why Choose Our Cultural Foundation?"}
            </h2>
            <p className={cn("text-lg text-muted-foreground max-w-3xl mx-auto", isRTL && "font-arabic")}>
              {isRTL
                ? "في المؤسسة الثقافية، نجمع بين التميز الأكاديمي والملاءمة للعالم الحقيقي. التزامنا بالتعليم الثقافي عالي الجودة والاعتراف العالمي ونجاح الطلاب يجعلنا الخيار الموثوق للمتعلمين في جميع أنحاء العالم."
                : "At our Cultural Foundation, we combine academic excellence with real-world relevance. Our commitment to high-quality cultural education, global recognition, and student success makes us the trusted choice for learners worldwide."}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="hover-lift border-border/50 shadow-elegant p-6 text-center bg-white group">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className={cn("text-xl font-bold mb-3 text-primary", isRTL ? "font-arabic" : "font-english")}>
                  {item.title}
                </h3>
                <p className={cn("text-sm text-muted-foreground leading-relaxed", isRTL && "font-arabic")}>
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className={cn("text-4xl md:text-5xl font-bold text-center mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
            {isRTL ? "استكشف المحتوى" : "Explore Content"}
          </h2>
          <p className={cn("text-center text-muted-foreground text-lg mb-16", isRTL && "font-arabic")}>
            {isRTL ? "اكتشف مجموعة متنوعة من المحتوى الثقافي والأدبي" : "Discover a diverse collection of cultural and literary content"}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="hover-lift border-0 shadow-none overflow-hidden group bg-white">
                  <CardHeader className="pb-4 text-center">
                    {/* Icon in Iraqi Red Light Box */}
                    <div className="w-20 h-20 rounded-2xl bg-iraqi-red-light flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform shadow-elegant">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>
                    {/* Count */}
                    <div className={cn("text-3xl font-bold text-primary mb-3", isRTL ? "font-arabic" : "font-english")}>
                      {feature.count}
                    </div>
                    {/* Title */}
                    <CardTitle className={cn("text-xl mb-3 text-primary font-semibold iraqi-title", isRTL ? "font-arabic" : "font-english")}>
                      {feature.title}
                    </CardTitle>
                    {/* Description */}
                    <CardDescription className={cn("text-sm leading-relaxed text-muted-foreground mb-6 min-h-[3rem]", isRTL && "font-arabic")}>
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button className="w-full bg-iraqi-red-light text-primary hover:bg-primary hover:text-white transition-all shadow-none border-0 rounded-xl font-medium" asChild>
                      <Link to={feature.link}>
                        {t.viewAll}
                        {isRTL ? (
                          <ArrowLeft className="w-4 h-4 mr-2" />
                        ) : (
                          <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                        )}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

