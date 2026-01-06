import { useState } from 'react'
import { translations } from '@/lib/i18n'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Play, Calendar, Clock, Eye } from 'lucide-react'

const Videos = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'
  const [selectedVideo, setSelectedVideo] = useState(null)
  
  const [videos] = useState([
    {
      id: 1,
      title: isRTL ? "ندوة عن الأدب العراقي المعاصر" : "Seminar on Contemporary Iraqi Literature",
      description: isRTL
        ? "ندوة حوارية مع كبار الأدباء العراقيين"
        : "A dialogue seminar with prominent Iraqi writers",
      thumbnail: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      date: "2024-01-20",
      duration: "45:30",
      views: 12500
    },
    {
      id: 2,
      title: isRTL ? "معرض الفن التشكيلي" : "Fine Arts Exhibition",
      description: isRTL
        ? "جولة في معرض الفن التشكيلي العراقي"
        : "A tour of the Iraqi fine arts exhibition",
      thumbnail: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      date: "2024-01-15",
      duration: "32:15",
      views: 8900
    },
    {
      id: 3,
      title: isRTL ? "قراءة شعرية" : "Poetry Reading",
      description: isRTL
        ? "أمسية شعرية مع شعراء عراقيين"
        : "A poetry evening with Iraqi poets",
      thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      date: "2024-01-10",
      duration: "28:45",
      views: 15200
    },
    {
      id: 4,
      title: isRTL ? "ورشة الكتابة الإبداعية" : "Creative Writing Workshop",
      description: isRTL
        ? "ورشة تدريبية حول تقنيات الكتابة الإبداعية"
        : "Training workshop on creative writing techniques",
      thumbnail: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      date: "2024-01-25",
      duration: "60:00",
      views: 9800
    },
    {
      id: 5,
      title: isRTL ? "حوار مع كاتب عراقي" : "Dialogue with an Iraqi Writer",
      description: isRTL
        ? "لقاء خاص مع أحد أبرز الكتاب العراقيين"
        : "Special meeting with one of the most prominent Iraqi writers",
      thumbnail: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      date: "2024-01-22",
      duration: "38:20",
      views: 11200
    },
    {
      id: 6,
      title: isRTL ? "مهرجان الثقافة العربية" : "Arabic Culture Festival",
      description: isRTL
        ? "تغطية شاملة لمهرجان الثقافة العربية السنوي"
        : "Comprehensive coverage of the annual Arabic Culture Festival",
      thumbnail: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      date: "2024-01-18",
      duration: "52:10",
      views: 18700
    },
  ])


  return (
    <div className={cn("min-h-screen py-12 bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className={cn("text-4xl md:text-5xl font-bold mb-4 text-foreground", isRTL ? "font-arabic" : "font-english")}>
            {t.videosTitle}
          </h1>
          <p className={cn("text-muted-foreground text-lg", isRTL && "font-arabic")}>
            {isRTL ? "شاهد أحدث الفيديوهات الثقافية" : "Watch the latest cultural videos"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <Card key={video.id} className="overflow-hidden hover-lift border-border/50 shadow-elegant bg-white group animate-fade-in-scale" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="relative aspect-video w-full overflow-hidden bg-muted cursor-pointer" onClick={() => setSelectedVideo(video)}>
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/95 rounded-full p-5 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-elegant-lg">
                    <Play className="w-10 h-10 text-primary group-hover:text-white fill-primary group-hover:fill-white transition-colors" />
                  </div>
                </div>
                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 z-10">
                  <div className={cn("flex items-center gap-1.5 px-3 py-1.5 bg-black/70 backdrop-blur-sm text-white text-xs font-semibold rounded-full", isRTL && "flex-row-reverse")}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{video.duration}</span>
                  </div>
                </div>
              </div>
              <CardHeader className="p-6">
                <CardTitle className={cn("text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors", isRTL ? "font-arabic" : "font-english")}>
                  {video.title}
                </CardTitle>
                <CardDescription className={cn("text-sm leading-relaxed line-clamp-2 mb-4", isRTL && "font-arabic")}>
                  {video.description}
                </CardDescription>
                
                {/* Date and Views */}
                <div className={cn("flex items-center gap-4 text-xs text-muted-foreground pt-4 border-t border-border/50 flex-wrap", isRTL && "flex-row-reverse")}>
                  <div className={cn("flex items-center gap-2 px-2 py-1 bg-iraqi-red-light rounded-lg", isRTL && "flex-row-reverse")}>
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span className="font-medium">{video.date}</span>
                  </div>
                  <div className={cn("flex items-center gap-2 px-2 py-1 bg-iraqi-red-light rounded-lg", isRTL && "flex-row-reverse")}>
                    <Eye className="w-3.5 h-3.5 text-primary" />
                    <span className="font-medium">{video.views.toLocaleString()}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <Button className="w-full gradient-primary text-white hover:opacity-90 transition-opacity shadow-elegant" onClick={() => setSelectedVideo(video)}>
                  {t.watchVideo}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white bg-black/50 rounded-full p-2 hover:bg-black/70"
            >
              ✕
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={selectedVideo.videoUrl}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Videos

