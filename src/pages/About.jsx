import { useRef } from 'react'
import { translations } from '@/lib/i18n'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const About = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'
  const contentRef = useRef(null)


  return (
    <div className={cn("min-h-screen py-12 bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className={cn("text-4xl md:text-5xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
            {t.about}
          </h1>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          <Card className="hover-lift border-border/50 shadow-elegant bg-white iraqi-accent animate-fade-in-up">
            <CardContent className="p-8">
              <h2 className={cn("text-2xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
                {isRTL ? "عن المؤسسة" : "About the Foundation"}
              </h2>
              <p className={cn("text-muted-foreground leading-relaxed text-base", isRTL && "font-arabic")}>
                {isRTL
                  ? "المؤسسة الثقافية هي منصة ثقافية أدبية فنية تحليلية نقدية تهدف إلى نشر الثقافة والأدب والفنون في العراق والعالم العربي. تأسست المؤسسة بهدف دعم المبدعين والمثقفين وتوفير منصة لعرض أعمالهم وإبداعاتهم."
                  : "The Cultural Foundation is a cultural, literary, artistic, analytical and critical platform aiming to spread culture, literature and arts in Iraq and the Arab world. The foundation was established to support creators and intellectuals and provide a platform to showcase their works and creativity."}
              </p>
            </CardContent>
          </Card>

          <Card className="hover-lift border-border/50 shadow-elegant bg-white iraqi-accent animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-8">
              <h2 className={cn("text-2xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
                {isRTL ? "رؤيتنا" : "Our Vision"}
              </h2>
              <p className={cn("text-muted-foreground leading-relaxed text-base", isRTL && "font-arabic")}>
                {isRTL
                  ? "نطمح إلى أن نكون منصة رائدة في نشر الثقافة والأدب والفنون، وأن نساهم في إثراء المشهد الثقافي العراقي والعربي من خلال دعم المبدعين وتنظيم الفعاليات الثقافية المتنوعة."
                  : "We aspire to be a leading platform in spreading culture, literature and arts, and to contribute to enriching the Iraqi and Arab cultural scene by supporting creators and organizing diverse cultural events."}
              </p>
            </CardContent>
          </Card>

          <Card className="hover-lift border-border/50 shadow-elegant bg-white iraqi-accent animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <CardContent className="p-8">
              <h2 className={cn("text-2xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
                {isRTL ? "رسالتنا" : "Our Mission"}
              </h2>
              <p className={cn("text-muted-foreground leading-relaxed text-base", isRTL && "font-arabic")}>
                {isRTL
                  ? "نسعى إلى نشر الثقافة والأدب والفنون من خلال تنظيم الفعاليات الثقافية، وإصدار المنشورات الأدبية والفنية، ودعم المبدعين في مختلف المجالات الثقافية والأدبية."
                  : "We seek to spread culture, literature and arts by organizing cultural events, publishing literary and artistic publications, and supporting creators in various cultural and literary fields."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default About

