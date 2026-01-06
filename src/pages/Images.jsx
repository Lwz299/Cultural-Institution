import { useState } from 'react'
import { translations } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { ZoomIn } from 'lucide-react'

const Images = ({ lang }) => {
  const t = translations[lang]
  const isRTL = lang === 'ar'
  const [selectedImage, setSelectedImage] = useState(null)
  
  const [images] = useState([
    { id: 1, url: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&q=80", title: isRTL ? "معرض فني" : "Art Gallery", category: isRTL ? "فن" : "Art" },
    { id: 2, url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80", title: isRTL ? "ثقافة عراقية" : "Iraqi Culture", category: isRTL ? "ثقافة" : "Culture" },
    { id: 3, url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80", title: isRTL ? "أدب عربي" : "Arabic Literature", category: isRTL ? "أدب" : "Literature" },
    { id: 4, url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80", title: isRTL ? "فعاليات ثقافية" : "Cultural Events", category: isRTL ? "فعاليات" : "Events" },
    { id: 5, url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80", title: isRTL ? "معرض كتب" : "Book Exhibition", category: isRTL ? "كتب" : "Books" },
    { id: 6, url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80", title: isRTL ? "ندوة أدبية" : "Literary Seminar", category: isRTL ? "ندوات" : "Seminars" },
    { id: 7, url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&q=80", title: isRTL ? "مكتبة ثقافية" : "Cultural Library", category: isRTL ? "مكتبات" : "Libraries" },
    { id: 8, url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80", title: isRTL ? "ورشة عمل" : "Workshop", category: isRTL ? "ورش" : "Workshops" },
    { id: 9, url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80", title: isRTL ? "مهرجان ثقافي" : "Cultural Festival", category: isRTL ? "مهرجانات" : "Festivals" },
    { id: 10, url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&q=80", title: isRTL ? "قراءة جماعية" : "Group Reading", category: isRTL ? "قراءة" : "Reading" },
    { id: 11, url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80", title: isRTL ? "جلسة حوارية" : "Dialogue Session", category: isRTL ? "حوار" : "Dialogue" },
    { id: 12, url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80", title: isRTL ? "إصدار جديد" : "New Release", category: isRTL ? "إصدارات" : "Releases" },
  ])


  return (
    <div className={cn("min-h-screen py-12 bg-white", isRTL && "font-arabic")} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className={cn("text-4xl md:text-5xl font-bold mb-4 text-foreground", isRTL ? "font-arabic" : "font-english")}>
            {t.imagesTitle}
          </h1>
          <p className={cn("text-muted-foreground text-lg", isRTL && "font-arabic")}>
            {t.gallery}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square shadow-elegant hover:shadow-elegant-lg transition-all animate-fade-in-scale"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-end p-4">
                <ZoomIn className="w-8 h-8 text-white mb-2" />
                <p className={cn("text-white font-semibold text-center", isRTL && "font-arabic")}>
                  {image.title}
                </p>
                <span className="text-white/80 text-xs mt-1">{image.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="max-w-full max-h-[90vh] object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Images

