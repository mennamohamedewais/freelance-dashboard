# 🚀 Freelance Dashboard

داشبورد احترافي لمتابعة مشاريع الفريلانس مبني بـ Python (Flask) + HTML/CSS/JS

## هيكل الملفات

```
freelance-dashboard/
├── app.py          ← Flask backend (نقطة البداية)
├── data.py         ← بيانات المشاريع والعملاء
├── templates/
│   └── index.html  ← الصفحة الرئيسية
└── static/
    ├── style.css   ← التصميم
    └── chart.js    ← الرسوم البيانية
```

## تشغيل المشروع

### 1. ثبّت المكتبات
```bash
pip install flask faker pandas
```

### 2. شغّل السيرفر
```bash
python app.py
```

### 3. افتح المتصفح
```
http://localhost:5000
```

## بعت المشروع للعميل؟

### الطريقة 1: Render.com (مجاني)
1. ارفع الكود على GitHub
2. روح render.com وسجّل دخول
3. اعمل "New Web Service" واربطه بالـ repo
4. في Start Command اكتب: `python app.py`
5. هو هيديك رابط جاهز للعميل ✅

### الطريقة 2: Railway.app (أسهل)
1. روح railway.app
2. "Deploy from GitHub"
3. اختار الـ repo وانتظر
4. هيديك رابط مباشرة ✅

### الطريقة 3: ابعت الكود مباشرة
1. اعمل zip للفولدر كله
2. ابعته للعميل
3. العميل يشغل: `pip install flask faker pandas` ثم `python app.py`

## تخصيص للعميل
- في `data.py` غيّر البيانات الوهمية ببيانات حقيقية من Excel أو Database
- في `index.html` غيّر اسم "Ahmed" باسم العميل
- في `static/style.css` غيّر الألوان في :root حسب هوية العميل
