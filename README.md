# المؤسسة الثقافية - Cultural Foundation

موقع إلكتروني ثقافي أدبي فني تحليلي نقدي متعدد اللغات (عربي/إنجليزي)

## 🚀 المميزات

- ✅ دعم اللغة العربية والإنجليزية (RTL/LTR)
- ✅ نشر المقالات والصور والفيديوهات
- ✅ قسم الفعاليات المؤسسية
- ✅ صفحة الأرشيف المنظمة
- ✅ تصميم احترافي بطبعة عراقية
- ✅ Responsive Design
- ✅ Animations سلسة باستخدام CSS

## 🛠️ التقنيات المستخدمة

- **React 19** - مكتبة JavaScript
- **Vite** - Build Tool
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI Components
- **Lucide React** - Icons

## 📦 التثبيت والتشغيل

### التثبيت
```bash
npm install
```

### التشغيل في وضع التطوير
```bash
npm run dev
```

### بناء المشروع للإنتاج
```bash
npm run build
```

### معاينة البناء
```bash
npm run preview
```

## 🌐 النشر على Vercel

المشروع جاهز للنشر على Vercel:

1. **رفع المشروع على GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **ربط المشروع بـ Vercel**
   - اذهب إلى [Vercel](https://vercel.com)
   - اضغط على "New Project"
   - اختر المستودع من GitHub
   - Vercel سيكتشف الإعدادات تلقائياً من `vercel.json`
   - اضغط على "Deploy"

3. **الإعدادات التلقائية**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
   - Framework Preset: Vite

## 📁 هيكل المشروع

```
test/
├── public/          # الملفات الثابتة
├── src/
│   ├── components/  # المكونات القابلة لإعادة الاستخدام
│   │   ├── ui/      # مكونات shadcn/ui
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   └── Footer.jsx
│   ├── pages/       # صفحات الموقع
│   ├── lib/         # المكتبات والأدوات
│   └── index.css    # الأنماط العامة
├── vercel.json      # إعدادات Vercel
└── package.json     # التبعيات
```

## 📝 ملاحظات مهمة

- المشروع يستخدم React Router DOM للـ Client-Side Routing
- جميع الصور من Unsplash (يمكن استبدالها لاحقاً)
- البيانات الحالية هي بيانات افتراضية (Mock Data)
- يمكن ربط المشروع بـ Backend API لاحقاً

## 🔧 التطوير المستقبلي

- [ ] ربط المشروع بـ Backend API
- [ ] إضافة نظام إدارة المحتوى (CMS)
- [ ] إضافة نظام التعليقات
- [ ] إضافة البحث المتقدم
- [ ] تحسين SEO

## 📄 الترخيص

هذا المشروع مملوك للمؤسسة الثقافية.
