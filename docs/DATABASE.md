# تصميم قاعدة البيانات (Database)

هذه مسودة أولية وليست مخططاً منفذاً. تُراجع الحقول قبل اختيار مزود قاعدة البيانات.

## companies
- id: معرف داخلي.
- company_name: اسم الشركة.
- country: الدولة.
- website: الموقع الإلكتروني.
- business_type: نوع النشاط/المشتري.
- created_at: تاريخ الإنشاء.

## contacts
- id: معرف داخلي.
- company_id: الشركة المرتبط بها.
- full_name: الاسم.
- job_title: المسمى الوظيفي.
- email: البريد الإلكتروني.
- phone: الهاتف أو واتساب عند توفره.
- created_at: تاريخ الإنشاء.

## products
- id: معرف المنتج.
- name: اسم المنتج.
- category: الفئة.
- description: الوصف.
- specifications: المواصفات الفنية المعتمدة.
- packaging_options: خيارات التعبئة.
- status: حالة النشر.

## rfq_requests
- id: معرف الطلب.
- company_id: الشركة.
- contact_id: جهة الاتصال، إن وجدت.
- product_id: المنتج، إن أمكن.
- quantity: الكمية ووحدتها.
- destination_country: دولة الوصول.
- destination_port: ميناء الوصول.
- packaging_requirements: متطلبات التعبئة.
- notes: تفاصيل إضافية.
- status: new / reviewing / quoted / negotiation / won / lost.
- created_at: تاريخ الطلب.

## اعتبارات مهمة
- لا نخزن بيانات غير ضرورية.
- نتحقق من صحة البيانات قبل إدخالها.
- لا نعرض بيانات العملاء للعامة.
- تُحدد صلاحيات الوصول وسياسة الاحتفاظ بالبيانات قبل الإطلاق.
