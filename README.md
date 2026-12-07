# مشروع TypeScript Expense CLI المصغّر

## نظرة عامة

يقرأ هذا التطبيق المصاريف من ملف JSON، ويتحقق من صحة السجلات، ويحسب إجماليات التقرير، ويطبع التقرير الناتج في الطرفية.

## المتطلبات

- Node.js يدعم الوحدة المضمّنة `node:fs/promises`.
- npm.
- لا يحدد الملف `package.json` إصدارًا أدنى محددًا لـ Node.js أو npm.

## التثبيت

نفّذ الأمر التالي من المجلد الرئيسي للمستودع لتثبيت الاعتمادات:

```bash
npm install
```

## البناء

لا يعرّف المشروع npm script خاص بالبناء. قم بترجمة TypeScript باستخدام المترجم مباشرة:

```bash
npx tsc
```

يستخدم الملف `tsconfig.json` المجلد `src/` كمصدر والمجلد `dist/` كمخرجات.

## الاستخدام

شغّل CLI المترجم ومرّر مسار ملف JSON كمعامل سطر الأوامر الأول:

```bash
node dist/Exercise/Ex6-cli_mini_project/Ex6-cli_mini_project.js src/Exercise/Ex6-cli_mini_project/data/expenses.json
```

يمكن أن يكون المسار مطلقًا أو نسبيًا إلى المجلد الرئيسي للمستودع. مثال لمسار نسبي:

```bash
node dist/Exercise/Ex6-cli_mini_project/Ex6-cli_mini_project.js ./src/Exercise/Ex6-cli_mini_project/data/expenses.json
```

إذا لم يُمرَّر مسار ملف، يعرض التطبيق:

```text
Error: Please provide a JSON file path.
```

## تنسيق الإدخال

يجب أن تكون القيمة الجذرية في ملف JSON مصفوفة من عناصر المصاريف.

| الخاصية | النوع | قواعد التحقق |
|---|---|---|
| `id` | `string` | نص مطلوب |
| `description` | `string` | نص مطلوب |
| `category` | `string` | نص مطلوب |
| `amount` | `number` | رقم مطلوب وقيمة محدودة (`Finite`) |
| `date` | `string` | نص مطلوب |

لا يتحقق التطبيق من تنسيق التاريخ أو من كون القيم النصية فارغة.

مثال:

```json
[
  {
    "id": "E001",
    "description": "Lunch",
    "category": "Food",
    "amount": 20,
    "date": "2026-12-01"
  },
  {
    "id": "E002",
    "description": "Taxi",
    "category": "Transport",
    "amount": 30,
    "date": "2026-12-01"
  },
  {
    "id": "E003",
    "description": "Groceries",
    "category": "Food",
    "amount": 100,
    "date": "2026-12-02"
  }
]
```

المصفوفة الفارغة إدخال صحيح، ويُنتج عنها تقرير بإجماليات تساوي صفرًا.

## إخراج التقرير

يعرض التقرير المعلومات التالية:

- إجمالي عدد المصاريف.
- إجمالي مبلغ المصاريف.
- متوسط مبلغ المصروف.
- إجمالي المبلغ لكل تصنيف.

بالنسبة للملف `data/expenses.json`، يكون الإخراج في الطرفية كالتالي:

```text

========== EXPENSE REPORT ==========

Total Expenses: 3
Total Amount:   $150.00
Average Amount: $50.00

Expenses By Category:

Food            $120.00
Transport       $30.00

====================================

```

تُعرض كل المبالغ بمنزلتين عشريتين. وتتبع إجماليات التصنيفات ترتيب ظهور التصنيف أولًا في مصفوفة الإدخال.

## معالجة الأخطاء

- إذا لم يُمرّر مسار ملف، يطبع التطبيق `Error: Please provide a JSON file path.` ويضبط `process.exitCode` على `1`.
- إذا تعذر قراءة الملف، يطبع التطبيق `Error: <error message>` ويضبط `process.exitCode` على `1`.
- إذا فشل تحليل JSON، يطبع التطبيق `Error: Invalid JSON syntax.` ويضبط `process.exitCode` على `1`.
- إذا كانت القيمة الجذرية ليست مصفوفة، يطبع التطبيق `Error: JSON data must be an array`.
- إذا كان أحد المصاريف يفتقد خاصية مطلوبة، أو يحتوي نوعًا غير صحيح، أو يحتوي `amount` على قيمة غير محدودة، يطبع التطبيق `Error: Invalid data format`.
- إذا حدث استثناء غير مصنّف، يطبع التطبيق `Unknown error occurred.`.

## الاختبارات

ملف اختبار Jest الخاص بـ CLI موجود في `src/__test__/Ex6-cli_mini_project.test.ts`.

شغّله من المجلد الرئيسي للمستودع باستخدام npm script الموجود:

```bash
npm test -- src/__test__/Ex6-cli_mini_project.test.ts
```

يستخدم هذا الأمر السكربت `test` الموجود، وهو `jest --runInBand`، ويحدد ملف اختبار CLI فقط.
