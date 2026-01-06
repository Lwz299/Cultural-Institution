import { translations } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const Footer = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'

  return (
    <footer
      className={cn(
        "border-t border-border/40 bg-iraqi-warm iraqi-pattern mt-auto shadow-elegant-lg",
        isRTL && "font-arabic"
      )}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className={cn("text-xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
              {t.about}
            </h3>
            <p className={cn("text-sm text-muted-foreground leading-relaxed", isRTL && "font-arabic")}>
              {isRTL
                ? "مؤسسة ثقافية أدبية فنية تحليلية نقدية تهدف إلى نشر الثقافة والأدب والفنون"
                : "A cultural, literary, artistic, analytical and critical foundation aiming to spread culture, literature and arts"}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={cn("text-xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
              {t.activities}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="/articles" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform"></span>
                  {t.articles}
                </a>
              </li>
              <li>
                <a href="/images" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform"></span>
                  {t.images}
                </a>
              </li>
              <li>
                <a href="/videos" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform"></span>
                  {t.videos}
                </a>
              </li>
              <li>
                <a href="/news" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform"></span>
                  {t.news}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={cn("text-xl font-bold mb-4 text-primary iraqi-title", isRTL ? "font-arabic" : "font-english")}>
              {t.contactUs}
            </h3>
            <p className={cn("text-sm text-muted-foreground leading-relaxed", isRTL && "font-arabic")}>
              {isRTL
                ? "للتواصل معنا، يرجى استخدام النموذج أو البريد الإلكتروني"
                : "To contact us, please use the form or email"}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 text-center">
          <p className={cn("text-sm text-muted-foreground", isRTL && "font-arabic")}>
            © {new Date().getFullYear()} {t.allRightsReserved}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

