# Vercelga joylash (login ishlashi uchun)

Vercelda disk faqat o'qish uchun, shuning uchun foydalanuvchilar Supabase'da saqlanadi.

1. https://supabase.com da loyiha oching. SQL Editor'da `supabase-schema.sql` ni bir marta to'liq ishga tushiring.
   Baza oldin yaratilgan bo'lsa, faqat oxirgi **v9** qismini ishga tushiring (AI feedback arxivi jadvali `ieltsx_ai_reports` va jadvallar huquqlarini yopish). Qayta ishga tushirish xavfsiz.
2. Vercel -> Project -> Settings -> Environment Variables:
   - `SUPABASE_URL` (https://xxxx.supabase.co)
   - `SUPABASE_SERVICE_ROLE_KEY` (Supabase -> Settings -> API -> **service_role**, anon emas)
   - `SESSION_SECRET` (uzun tasodifiy matn: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)
   - `ADMIN_EMAILS`, `PUBLIC_URL`, `GOOGLE_CLIENT_ID`
   - Email (parolni tiklash va emailni tasdiqlash xatlari uchun). Bularsiz sayt hech qanday xat yubormaydi:
     - Gmail orqali (domen shart emas): Google hisobida 2-Step Verification ni yoqing, https://myaccount.google.com/apppasswords
       da "app password" yarating, keyin `SMTP_USER` = Gmail manzilingiz, `SMTP_PASS` = o'sha 16 harfli parol (oddiy parol emas).
     - yoki Resend: `RESEND_API_KEY` + `MAIL_FROM` (Resend'da o'z domeningizni tasdiqlagan bo'lishingiz kerak, vercel.app bo'lmaydi).
   - `OPENAI_API_KEY` (AI tekshiruvi uchun: https://platform.openai.com/api-keys). Hisobga kredit ham kerak: https://platform.openai.com/settings/organization/billing (ChatGPT obunasi API'ni o'z ichiga olmaydi). `AI_PROVIDER` qo'yilgan bo'lsa, qiymati `openai` bo'lsin.
   - Payme (avtomatik to'lov, ixtiyoriy): `PAYME_MERCHANT_ID`, `PAYME_MERCHANT_KEY`, `PAYME_TEST_MODE` (sinovda `true`).
     Supabase'da `supabase-schema.sql` ning **v10** qismini ishga tushiring. To'liq qo'llanma: `PAYME_SETUP.md`.
   - UzCloud (Listening audiolari, ixtiyoriy): `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`. Qanday ulash pastda: **UzCloud ombori**.
3. Redeploy qiling.
4. `https://SAYTINGIZ/api/health` ni oching: `problems` bo'sh bo'lishi kerak, `"mail"` esa `"smtp"` yoki `"resend"` (false emas). `https://SAYTINGIZ/api/ai/status` da `"configured":true` chiqsa, AI ulangan.
5. Google: Cloud Console -> Credentials -> Authorized JavaScript origins ga `https://SAYTINGIZ` (oxirida `/` siz) qo'shing.

## UzCloud ombori (Listening audiolari)

Kalitlar qo'yilmaguncha sayt avvalgidek ishlaydi: audio Supabase'dan o'ynaydi.

1. https://console.uzcloud.uz -> IELTS-X uchun olingan ombor -> yangi bucket yarating. Turi **Private** bo'lsin.
2. Shu omborning o'zida yangi kalit yarating. Secret Key faqat bir marta ko'rsatiladi.
3. Vercel -> IELTS-X loyihasi -> Settings -> Environment Variables:
   - `S3_BUCKET` = bucket'ning to'liq nomi, oxiridagi raqami bilan (havola emas)
   - `S3_ACCESS_KEY_ID` = Access Key (20 ta katta harf va raqam)
   - `S3_SECRET_ACCESS_KEY` = Secret Key (uzunrog'i)
   Kalitlarni kodga, chatga yoki GitHub'ga yozmang.
4. Redeploy qiling: kalitlar saytga faqat shundan keyin yetadi.
5. Admin panel -> **UzCloud files**:
   - **Check connection**: yozish, o'qish va bucket yopiqligi tekshiriladi.
   - **Copy**: audiolar ko'chiriladi, har nusxa asliga solishtiriladi. Sahifani yopmang; yopilsa, keyin qolganidan davom etadi.
   - **Switch on**: testlar audioni UzCloud'dan o'ynaydi. **Switch off** faqat hamma asl fayl Supabase'da turgan bo'lsa ishlaydi.

Sayt Supabase'dagi asl fayllarni o'zi o'chirmaydi: UzCloud javob bermasa, brauzer audioni o'sha yerdan oladi.
Asli Supabase'dan qo'lda o'chirilgan audio faqat UzCloud'dan o'ynaydi. Bunday audio bor paytda **Switch off** bloklanadi va
`S3_BUCKET` ni boshqa bucket'ga almashtirib bo'lmaydi: avval asl faylni shu nom bilan Supabase'dagi `ieltsx-media/audio` ga qaytaring.
Yangi yuklangan audio avval Supabase'dan o'ynaydi; **Copy** yana bosilsa, u ham ko'chadi.
