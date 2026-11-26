# Orivix Order Sheet

অর্ডারের তথ্য লিখে Enter চাপলে রসিদ প্রিন্ট হয়, গুগল শিটে সারি যোগ হয়, আর হিস্ট্রি ও শিট অ্যাপের ভেতরেই দেখা যায়। মোবাইল ও কম্পিউটার দুটোতেই চলে।

## লেখার নিয়ম

প্রতি লাইনে `নাম : মান` আকারে লিখুন:

```
নাম : আফসানা মিমি
নাম্বার : 01754603269
জেলা : বরিশাল
থানা : কোতালী
ঠিকানা : চরমোনাই
চুড়ি সাইজ : ২.৪
COD : 600
```

ঠিকানা, থানা ও জেলা মিলে পুরো ঠিকানা হয়। COD টাকার ঘরে যায়। বাকি সব লাইন নোটে জমা হয়।

## GitHub থেকে চালু ও রিলিজ করার ধাপ

1. github.com এ লগইন করে ডান উপরে **+ → New repository** চাপুন। নাম দিন `orivix-order-sheet`, **Public** বেছে **Create repository** চাপুন।
2. নতুন পাতায় **uploading an existing file** লিংকে চাপুন। এই ফোল্ডারের সব ফাইল ও ফোল্ডার (`index.html`, `manifest.webmanifest`, `icons`, `apps-script`, `.nojekyll`) টেনে এনে ছেড়ে দিন। তারপর **Commit changes** চাপুন।
3. **Settings → Pages** এ যান। **Source** এ **Deploy from a branch** বেছে **Branch: main** ও **/ (root)** ঠিক করে **Save** চাপুন।
4. এক-দুই মিনিট পর একই পাতায় অ্যাপের লিংক দেখাবে, যেমন `https://আপনার-ইউজারনেম.github.io/orivix-order-sheet/`।
5. রিলিজ করতে repository-র ডান পাশে **Releases → Create a new release** চাপুন। **Choose a tag** এ `v1.0.2` লিখে **Create new tag** চাপুন। Title দিন `Orivix Order Sheet v1.0.2`। নিচে `orivix-order-sheet-v1.0.2.zip` ফাইলটি টেনে ছেড়ে দিন, তারপর **Publish release** চাপুন।

## গুগল শিট জোড়া

অ্যাপ খুলে **সেটআপ** ট্যাবের ধাপগুলো অনুসরণ করুন। কোডটি `apps-script/Code.gs` ফাইলেও আছে।

প্রতিটি ফোন বা কম্পিউটারে Web app URL একবার করে বসাতে হয়। সবার জন্য একবারে ঠিক করতে চাইলে `index.html` খুলে এই লাইনে নিজের URL বসান, তারপর আবার আপলোড করুন:

```
const DEFAULT_URL='',DEFAULT_SHEET='';
```

## ফোনে ইনস্টল

অ্যাপের লিংক ফোনের ব্রাউজারে খুলে মেনু থেকে **Add to Home screen** দিন।

## নতুন সংস্করণ

`index.html` বদলে GitHub-এ আবার আপলোড (Commit) করুন। তারপর **Releases → Draft a new release** থেকে নতুন ট্যাগ (`v1.0.3`) দিয়ে রিলিজ করুন।
