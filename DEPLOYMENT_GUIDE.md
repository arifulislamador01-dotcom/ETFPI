# 🚀 Deploy to GitHub Pages - Complete Guide

## 📖 English Version

### Prerequisites
- GitHub account (free at https://github.com)
- Git installed on your computer
- Your React project ready

---

## Step-by-Step Deployment

### **STEP 1: Create GitHub Account & Repository**

1. Go to https://github.com/signup
2. Create a new account (or use existing)
3. Click the **"+"** icon (top-right) → **"New repository"**
4. Fill in:
   - **Repository name:** `electrical-technology-portal`
   - **Description:** "Advanced Electrical Technology Educational Portal"
   - **Visibility:** PUBLIC (important for GitHub Pages)
   - **Initialize with README:** ✓ (check this)
5. Click **"Create repository"**

---

### **STEP 2: Install Git Locally**

Visit https://git-scm.com/ and install Git for your OS.

Verify installation:
```bash
git --version
```

---

### **STEP 3: Setup Git on Your Computer**

Open terminal/command prompt and run:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

### **STEP 4: Install gh-pages Package**

In your project folder, run:

```bash
npm install --save-dev gh-pages
```

---

### **STEP 5: Update package.json**

Open `package.json` and find the line:
```json
"homepage": "https://yourusername.github.io/electrical-technology-portal/"
```

Replace `yourusername` with your actual GitHub username.

Also make sure these scripts exist:
```json
"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build",
  "deploy": "gh-pages -d build",
  "predeploy": "npm run build"
}
```

---

### **STEP 6: Build Production Version**

```bash
npm run build
```

Wait for the build to complete (2-3 minutes).

---

### **STEP 7: Deploy to GitHub Pages**

```bash
npm run deploy
```

You'll see messages like:
```
> gh-pages -d build
Published
```

This means it's deployed! ✅

---

### **STEP 8: Enable GitHub Pages**

1. Go to your GitHub repository
2. Click **Settings** (gear icon, top-right)
3. In left sidebar, click **Pages**
4. Under "Source":
   - **Branch:** Select `gh-pages`
   - **Folder:** Select `/ (root)`
5. Click **Save**

---

### **STEP 9: Access Your Live Portal**

Your website is now live at:
```
https://yourusername.github.io/electrical-technology-portal/
```

It takes 2-5 minutes for the first deployment to appear.

---

## 🔄 Making Updates

After initial deployment, to make changes:

### Update Your Code
```bash
# Make changes to your files
# e.g., edit App.jsx
```

### Build & Deploy
```bash
npm run build
npm run deploy
```

### Push Changes to GitHub
```bash
git add .
git commit -m "Updated: Description of changes"
git push origin main
```

---

## 🐛 Troubleshooting Deployment

### **Problem: GitHub Pages not showing**
- ✅ Wait 5-10 minutes for first deployment
- ✅ Check Settings → Pages (is it enabled?)
- ✅ Is the branch set to `gh-pages`?

### **Problem: Blank page or 404**
**Solutions:**
1. Check browser console (F12) for errors
2. Verify `homepage` in package.json is correct
3. Rebuild: `npm run build && npm run deploy`

### **Problem: Styles not loading**
**Solutions:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Try incognito mode
3. Check that `tailwind.config.js` exists
4. Rebuild and redeploy

### **Problem: Assets returning 404**
**Solutions:**
1. Check all file paths are relative (not absolute)
2. Verify all imports are correct
3. Check public folder is setup correctly

---

## 📊 Deployment Checklist

- ✅ GitHub account created
- ✅ Repository created (public)
- ✅ Git installed locally
- ✅ `npm install` completed
- ✅ `npm run build` succeeds
- ✅ `gh-pages` package installed
- ✅ `package.json` homepage updated
- ✅ `npm run deploy` completes
- ✅ GitHub Pages enabled
- ✅ Website live and working

---

## 🎯 Verify Live Portal

Once deployed:

1. **Check URL works:** https://yourusername.github.io/electrical-technology-portal/
2. **Test Student Login:** Roll 747155
3. **Test Teacher Login:** Password teacher123
4. **Test Features:**
   - Dark/Light mode toggle
   - Language switch (EN/BN)
   - All pages load
   - No console errors (F12)

---

---

## 📖 বাংলা সংস্করণ

### পূর্বশর্ত
- GitHub অ্যাকাউন্ট (বিনামূল্যে https://github.com)
- আপনার কম্পিউটারে Git ইনস্টল করা আছে
- আপনার React প্রজেক্ট প্রস্তুত

---

## ধাপে ধাপে ডিপ্লয়মেন্ট

### **ধাপ ১: GitHub অ্যাকাউন্ট এবং রেপোজিটরি তৈরি করুন**

1. https://github.com/signup এ যান
2. নতুন অ্যাকাউন্ট তৈরি করুন (বা বিদ্যমান ব্যবহার করুন)
3. **"+"** আইকন ক্লিক করুন (উপরের ডানদিকে) → **"New repository"**
4. পূরণ করুন:
   - **Repository name:** `electrical-technology-portal`
   - **Description:** "Advanced Electrical Technology Educational Portal"
   - **Visibility:** PUBLIC (GitHub Pages এর জন্য গুরুত্বপূর্ণ)
   - **Initialize with README:** ✓ (চেক করুন)
5. **"Create repository"** ক্লিক করুন

---

### **ধাপ ২: স্থানীয়ভাবে Git ইনস্টল করুন**

https://git-scm.com/ ভিজিট করুন এবং আপনার OS এর জন্য Git ইনস্টল করুন।

ইনস্টলেশন যাচাই করুন:
```bash
git --version
```

---

### **ধাপ ৩: আপনার কম্পিউটারে Git সেটআপ করুন**

টার্মিনাল/কমান্ড প্রম্পট খুলুন এবং চালান:

```bash
git config --global user.name "আপনার নাম"
git config --global user.email "আপনার.ইমেইল@উদাহরণ.com"
```

---

### **ধাপ ৪: gh-pages প্যাকেজ ইনস্টল করুন**

আপনার প্রজেক্ট ফোল্ডারে চালান:

```bash
npm install --save-dev gh-pages
```

---

### **ধাপ ৫: package.json আপডেট করুন**

`package.json` খুলুন এবং খুঁজুন:
```json
"homepage": "https://yourusername.github.io/electrical-technology-portal/"
```

`yourusername` এর জায়গায় আপনার GitHub ইউজারনেম রাখুন।

এছাড়াও নিশ্চিত করুন এই স্ক্রিপ্টগুলি আছে:
```json
"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build",
  "deploy": "gh-pages -d build",
  "predeploy": "npm run build"
}
```

---

### **ধাপ ৬: প্রোডাকশন সংস্করণ তৈরি করুন**

```bash
npm run build
```

বিল্ড সম্পূর্ণ হওয়ার জন্য অপেক্ষা করুন (২-৩ মিনিট)।

---

### **ধাপ ৭: GitHub Pages এ ডিপ্লয় করুন**

```bash
npm run deploy
```

আপনি এই মেসেজ দেখবেন:
```
> gh-pages -d build
Published
```

এর মানে এটি ডিপ্লয় করা হয়েছে! ✅

---

### **ধাপ ৮: GitHub Pages সক্ষম করুন**

1. আপনার GitHub রেপোজিটরিতে যান
2. **Settings** ক্লিক করুন (গিয়ার আইকন, উপরের ডানদিকে)
3. বাম সাইডবারে **Pages** ক্লিক করুন
4. "Source" এর অধীনে:
   - **Branch:** `gh-pages` নির্বাচন করুন
   - **Folder:** `/ (root)` নির্বাচন করুন
5. **Save** ক্লিক করুন

---

### **ধাপ ৯: আপনার লাইভ পোর্টাল অ্যাক্সেস করুন**

আপনার ওয়েবসাইট এখন লাইভ:
```
https://yourusername.github.io/electrical-technology-portal/
```

প্রথম ডিপ্লয়মেন্টের জন্য ২-৫ মিনিট সময় লাগে।

---

## 🔄 পরিবর্তন করা

প্রাথমিক ডিপ্লয়মেন্টের পরে, পরিবর্তন করতে:

### আপনার কোড আপডেট করুন
```bash
# আপনার ফাইলে পরিবর্তন করুন
# যেমন, App.jsx সম্পাদনা করুন
```

### বিল্ড এবং ডিপ্লয় করুন
```bash
npm run build
npm run deploy
```

### GitHub এ পরিবর্তন পুশ করুন
```bash
git add .
git commit -m "আপডেট করা হয়েছে: পরিবর্তনের বর্ণনা"
git push origin main
```

---

## 🐛 ডিপ্লয়মেন্ট সমস্যা সমাধান

### **সমস্যা: GitHub Pages দেখা যাচ্ছে না**
- ✅ প্রথম ডিপ্লয়মেন্টের জন্য ৫-১০ মিনিট অপেক্ষা করুন
- ✅ Settings → Pages চেক করুন (এটি সক্ষম আছে?)
- ✅ ব্রাঞ্চ `gh-pages` এ সেট করা আছে?

### **সমস্যা: খালি পেজ বা 404**
**সমাধান:**
1. ব্রাউজার কনসোল চেক করুন (F12) ত্রুটির জন্য
2. `package.json` এ `homepage` যাচাই করুন সঠিক কিনা
3. পুনর্নির্মাণ করুন: `npm run build && npm run deploy`

### **সমস্যা: স্টাইল লোড হচ্ছে না**
**সমাধান:**
1. ব্রাউজার ক্যাশ সাফ করুন (Ctrl+Shift+Delete)
2. ইনকগনিটো মোড চেষ্টা করুন
3. `tailwind.config.js` আছে কিনা চেক করুন
4. পুনর্নির্মাণ এবং পুনর্ডিপ্লয় করুন

### **সমস্যা: সম্পদ 404 ফেরত দিচ্ছে**
**সমাধান:**
1. সব ফাইল পাথ রিলেটিভ কিনা চেক করুন (পরম নয়)
2. সব ইম্পোর্ট সঠিক কিনা যাচাই করুন
3. public ফোল্ডার সঠিকভাবে সেটআপ আছে কিনা চেক করুন

---

## 📊 ডিপ্লয়মেন্ট চেকলিস্ট

- ✅ GitHub অ্যাকাউন্ট তৈরি করা হয়েছে
- ✅ রেপোজিটরি তৈরি করা হয়েছে (পাবলিক)
- ✅ স্থানীয়ভাবে Git ইনস্টল করা হয়েছে
- ✅ `npm install` সম্পূর্ণ হয়েছে
- ✅ `npm run build` সফল হয়েছে
- ✅ `gh-pages` প্যাকেজ ইনস্টল করা হয়েছে
- ✅ `package.json` homepage আপডেট করা হয়েছে
- ✅ `npm run deploy` সম্পূর্ণ হয়েছে
- ✅ GitHub Pages সক্ষম করা হয়েছে
- ✅ ওয়েবসাইট লাইভ এবং কাজ করছে

---

## 🎯 লাইভ পোর্টাল যাচাই করুন

একবার ডিপ্লয় করার পরে:

1. **URL কাজ করে:** https://yourusername.github.io/electrical-technology-portal/
2. **শিক্ষার্থী লগইন পরীক্ষা করুন:** রোল 747155
3. **শিক্ষক লগইন পরীক্ষা করুন:** পাসওয়ার্ড teacher123
4. **ফিচার পরীক্ষা করুন:**
   - ডার্ক/লাইট মোড টগল
   - ভাষা স্যুইচ (EN/BN)
   - সব পেজ লোড হয়
   - কোনো কনসোল ত্রুটি নেই (F12)

---

## 📞 সাপোর্ট এবং সহায়তা

**সমস্যা মুখোমুখি হলে:**
1. GitHub Issues তৈরি করুন
2. Stack Overflow এ প্রশ্ন জিজ্ঞাসা করুন
3. React ডকুমেন্টেশন পড়ুন

---

## 🎉 সফল ডিপ্লয়মেন্ট!

Congratulations! আপনার Electrical Technology পোর্টাল এখন বিশ্বব্যাপী অনলাইনে আছে!

**আপনার বন্ধুদের সাথে শেয়ার করুন:** https://yourusername.github.io/electrical-technology-portal/

---

**Version:** 2.0.0  
**Last Updated:** April 2026  
**Status:** Production Ready ✅

**Made with ⚡ by Md. Ariful Islam**
