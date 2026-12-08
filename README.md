# Fair Bill Guardian

صمم واجهة تطبيق ويب وجوال تفاعلية باللغة العربية (RTL) لنظام اسمه "بيّنة Bayyinah" لإدارة فواتير الاتصالات بذكاء. التصميم عصري ونظيف بألوان هادئة (أبيض، كحلي، وأخضر زمردي).

اجعل الواجهة مقسمة إلى 3 تبويبات أو أزرار تنقل واضحة في الأعلى لتجربتها بسرعة في 30 ثانية:

1. تنبيه استباقي (قبل صدور الفاتورة): يعرض ملخصاً واضحاً: "ارتفاع غير معتاد في استهلاك البيانات (+45%) بسبب البث المرئي خارج الواي فاي. الفاتورة المتوقعة 285 ريال بدلاً من 195 ريال".

2. الاعتراض وحماية الخدمة: يعرض بنود الفاتورة، وبند رسوم إضافية بقيمة 90 ريال مع زر "اعتراض سريع". عند الضغط على الزر تظهر رسالة تأكيد خضراء: "تم تعليق مبلغ 90 ريال للمراجعة، يمكنك سداد 195 ريال الآن ولن يتم فصل خدمتك أثناء المراجعة".

3. تصنيف التعثر (لوحة المشغّل): يعرض 3 بطاقات ذكية لتصنيف الحالات تلقائياً: (1) حالة اعتراض مشروع ← توجيه لمسار المراجعة السريع دون تحصيل، (2) ضائقة مالية ← اقتراح خطة تقسيط مرنة، (3) اشتباه احتيال ← إيقاف فوري للخدمة.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://fair-bill-guardian.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/786e1b14-e145-4e60-a41a-f07e782ecdcc).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
