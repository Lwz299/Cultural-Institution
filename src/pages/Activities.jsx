import { useState } from 'react'
import { translations } from '@/lib/i18n'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ChevronDown, Calendar, MapPin, Users } from 'lucide-react'

const Activities = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'
  const [expandedActivity, setExpandedActivity] = useState(null)
  
  const [activities] = useState([
    {
      id: 1,
      title: isRTL ? "قسم الأدب والنقد" : "Literature and Criticism Department",
      shortDescription: isRTL
        ? "يهتم القسم بنشر الأدب العربي والعراقي وإقامة الندوات النقدية"
        : "The department focuses on publishing Arabic and Iraqi literature and organizing critical seminars",
      fullDescription: isRTL
        ? "قسم الأدب والنقد هو أحد الأقسام الرئيسية في المؤسسة، ويهتم بنشر الأدب العربي والعراقي المعاصر، وإقامة الندوات النقدية والمحاضرات الأدبية. ينظم القسم فعاليات دورية مثل أمسيات شعرية وقراءات قصصية وورش عمل حول الكتابة الإبداعية."
        : "The Literature and Criticism Department is one of the main departments in the foundation, focusing on publishing contemporary Arabic and Iraqi literature, organizing critical seminars and literary lectures. The department organizes regular events such as poetry evenings, story readings, and creative writing workshops.",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
      date: "2024-01-20",
      location: isRTL ? "بغداد" : "Baghdad",
      participants: 50,
      events: 12,
      icon: "📚"
    },
    {
      id: 2,
      title: isRTL ? "قسم الفنون التشكيلية" : "Fine Arts Department",
      shortDescription: isRTL
        ? "يعرض أعمال الفنانين العراقيين ويقيم معارض فنية دورية"
        : "Exhibits works of Iraqi artists and organizes regular art exhibitions",
      fullDescription: isRTL
        ? "قسم الفنون التشكيلية يهتم بدعم الفنانين العراقيين وعرض أعمالهم الفنية. ينظم القسم معارض فنية دورية في مختلف أنواع الفنون التشكيلية مثل الرسم والنحت والتصوير الفوتوغرافي. كما يقيم ورش عمل فنية وندوات حول تاريخ الفن العراقي."
        : "The Fine Arts Department focuses on supporting Iraqi artists and showcasing their artistic works. The department organizes regular art exhibitions in various types of fine arts such as painting, sculpture, and photography. It also holds art workshops and seminars on the history of Iraqi art.",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
      date: "2024-01-18",
      location: isRTL ? "البصرة" : "Basra",
      participants: 30,
      events: 8,
      icon: "🎨"
    },
    {
      id: 3,
      title: isRTL ? "قسم الدراسات الثقافية" : "Cultural Studies Department",
      shortDescription: isRTL
        ? "يركز على البحث والدراسة في المجالات الثقافية المختلفة"
        : "Focuses on research and study in various cultural fields",
      fullDescription: isRTL
        ? "قسم الدراسات الثقافية يهتم بإجراء البحوث والدراسات في المجالات الثقافية المختلفة. ينشر القسم أبحاثاً أكاديمية ودراسات تحليلية حول الثقافة العراقية والعربية. كما ينظم مؤتمرات علمية وندوات بحثية حول قضايا ثقافية معاصرة."
        : "The Cultural Studies Department focuses on conducting research and studies in various cultural fields. The department publishes academic research and analytical studies on Iraqi and Arabic culture. It also organizes scientific conferences and research seminars on contemporary cultural issues.",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80",
      date: "2024-01-15",
      location: isRTL ? "أربيل" : "Erbil",
      participants: 40,
      events: 15,
      icon: "🔬"
    },
    {
      id: 4,
      title: isRTL ? "قسم المسرح والفنون الأدائية" : "Theater and Performing Arts Department",
      shortDescription: isRTL
        ? "يدعم المسرح العراقي والفنون الأدائية المختلفة"
        : "Supports Iraqi theater and various performing arts",
      fullDescription: isRTL
        ? "قسم المسرح والفنون الأدائية يهتم بدعم وتطوير المسرح العراقي والفنون الأدائية. ينظم القسم عروضاً مسرحية وورش عمل حول التمثيل والإخراج. كما يقيم مهرجانات مسرحية سنوية."
        : "The Theater and Performing Arts Department focuses on supporting and developing Iraqi theater and performing arts. The department organizes theatrical performances and workshops on acting and directing. It also holds annual theater festivals.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
      date: "2024-01-22",
      location: isRTL ? "بغداد" : "Baghdad",
      participants: 35,
      events: 10,
      icon: "🎭"
    },
    {
      id: 5,
      title: isRTL ? "قسم الترجمة والنشر" : "Translation and Publishing Department",
      shortDescription: isRTL
        ? "يهتم بترجمة الأعمال الأدبية ونشر الكتب الثقافية"
        : "Focuses on translating literary works and publishing cultural books",
      fullDescription: isRTL
        ? "قسم الترجمة والنشر يهتم بترجمة الأعمال الأدبية من وإلى العربية، ونشر الكتب الثقافية والأدبية. يضم القسم فريقاً من المترجمين المحترفين والناشرين المتخصصين."
        : "The Translation and Publishing Department focuses on translating literary works from and into Arabic, and publishing cultural and literary books. The department includes a team of professional translators and specialized publishers.",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80",
      date: "2024-01-19",
      location: isRTL ? "البصرة" : "Basra",
      participants: 25,
      events: 6,
      icon: "📖"
    },
  ])


  const toggleActivity = (id) => {
    setExpandedActivity(expandedActivity === id ? null : id)
  }

  return (
    <div className={cn("min-h-screen py-12 bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className={cn("text-4xl md:text-5xl font-bold mb-4 gradient-text", isRTL ? "font-arabic" : "font-english")}>
            {t.activitiesTitle}
          </h1>
          <p className={cn("text-muted-foreground text-lg max-w-2xl mx-auto", isRTL && "font-arabic")}>
            {t.activitiesDescription}
          </p>
        </div>

        <div className="space-y-6">
          {activities.map((activity, index) => {
            const isExpanded = expandedActivity === activity.id
            
            return (
              <Card key={activity.id} className="overflow-hidden hover-lift border-border/50 shadow-elegant-lg bg-white group animate-fade-in-scale" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                  <div className="md:col-span-1 aspect-video md:aspect-auto overflow-hidden relative">
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {/* Icon Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center shadow-elegant-lg text-2xl">
                        {activity.icon}
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2 p-6 md:p-8">
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className={cn("text-2xl md:text-3xl mb-3 group-hover:text-primary transition-colors", isRTL ? "font-arabic" : "font-english")}>
                        {activity.title}
                      </CardTitle>
                      <div className={cn("flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 pb-4 border-b border-border/50", isRTL && "flex-row-reverse")}>
                        <div className={cn("flex items-center gap-2 px-3 py-1.5 bg-iraqi-red-light rounded-lg", isRTL && "flex-row-reverse")}>
                          <Calendar className="w-4 h-4 text-primary" />
                          <span className="font-medium">{activity.date}</span>
                        </div>
                        <div className={cn("flex items-center gap-2 px-3 py-1.5 bg-iraqi-green-light rounded-lg", isRTL && "flex-row-reverse")}>
                          <MapPin className="w-4 h-4 text-accent" />
                          <span className="font-medium">{activity.location}</span>
                        </div>
                        <div className={cn("flex items-center gap-2 px-3 py-1.5 bg-iraqi-red-light rounded-lg", isRTL && "flex-row-reverse")}>
                          <Users className="w-4 h-4 text-primary" />
                          <span className="font-medium">{activity.participants} {isRTL ? "مشارك" : "participants"}</span>
                        </div>
                        <div className={cn("flex items-center gap-2 px-3 py-1.5 bg-iraqi-gold-light rounded-lg", isRTL && "flex-row-reverse")}>
                          <span className="text-primary font-bold">{activity.events}</span>
                          <span className="font-medium">{isRTL ? "فعالية" : "events"}</span>
                        </div>
                      </div>
                      <CardDescription className={cn("text-base leading-relaxed", isRTL && "font-arabic")}>
                        {activity.shortDescription}
                      </CardDescription>
                    </CardHeader>
                    
                    {isExpanded && (
                      <CardContent className="p-0 mb-4 animate-fade-in-up">
                        <p className={cn("text-muted-foreground leading-relaxed", isRTL && "font-arabic")}>
                          {activity.fullDescription}
                        </p>
                      </CardContent>
                    )}
                    
                    <Button
                      variant="outline"
                      onClick={() => toggleActivity(activity.id)}
                      className={cn("w-full md:w-auto border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all", isRTL && "font-arabic")}
                    >
                      {isExpanded ? (isRTL ? "إخفاء التفاصيل" : "Hide Details") : t.viewDetails}
                      <ChevronDown className={cn(
                        "w-4 h-4 transition-transform",
                        isRTL ? "mr-2" : "ml-2",
                        isExpanded && "rotate-180"
                      )} />
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Activities

