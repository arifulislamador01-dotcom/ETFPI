# ⚡ Electrical Technology Portal - Getting Started Guide

## 🚀 English Version

### Step 1: System Requirements
- **Node.js:** v16 or higher
- **npm:** v7 or higher
- **Operating System:** Windows, Mac, or Linux
- **Browser:** Chrome, Firefox, Safari, or Edge (latest version)

### Step 2: Download Files
Download all files from the outputs folder:
- `App.jsx`
- `index.jsx`
- `index.css`
- `index.html`
- `package.json`

### Step 3: Create Project Folder

**Windows (Command Prompt):**
```cmd
mkdir electrical-technology-portal
cd electrical-technology-portal
```

**Mac/Linux (Terminal):**
```bash
mkdir electrical-technology-portal
cd electrical-technology-portal
```

### Step 4: Create Folder Structure

```
electrical-technology-portal/
├── public/
│   └── index.html         (put here)
├── src/
│   ├── App.jsx           (put here)
│   ├── index.jsx         (put here)
│   └── index.css         (put here)
└── package.json          (put in root)
```

### Step 5: Install Dependencies

```bash
npm install
```

This will take 2-5 minutes depending on your internet speed.

### Step 6: Setup Configuration Files

Copy the `tailwind.config.js` file to your project root.

### Step 7: Start Development Server

```bash
npm start
```

Your browser will automatically open at `http://localhost:3000`

### Step 8: Test the Portal

**Student Login:**
- Roll Number: `747155`
- Semester: `7`
- Shift: `1`
- Password: Any value

**Teacher Login:**
- Password: `teacher123`

---

## 🎓 বাংলা সংস্করণ

### ধাপ ১: সিস্টেম প্রয়োজনীয়তা
- **Node.js:** v16 বা তার উপরে
- **npm:** v7 বা তার উপরে
- **অপারেটিং সিস্টেম:** Windows, Mac, বা Linux
- **ব্রাউজার:** Chrome, Firefox, Safari, বা Edge (সর্বশেষ সংস্করণ)

### ধাপ ২: ফাইল ডাউনলোড করুন

outputs ফোল্ডার থেকে সব ফাইল ডাউনলোড করুন:
- `App.jsx`
- `index.jsx`
- `index.css`
- `index.html`
- `package.json`

### ধাপ ৩: প্রজেক্ট ফোল্ডার তৈরি করুন

**Windows (Command Prompt):**
```cmd
mkdir electrical-technology-portal
cd electrical-technology-portal
```

**Mac/Linux (Terminal):**
```bash
mkdir electrical-technology-portal
cd electrical-technology-portal
```

### ধাপ ৪: ফোল্ডার স্ট্রাকচার তৈরি করুন

```
electrical-technology-portal/
├── public/
│   └── index.html         (এখানে রাখুন)
├── src/
│   ├── App.jsx           (এখানে রাখুন)
│   ├── index.jsx         (এখানে রাখুন)
│   └── index.css         (এখানে রাখুন)
└── package.json          (রুটে রাখুন)
```

### ধাপ ৫: ডিপেন্ডেন্সি ইনস্টল করুন

```bash
npm install
```

এটি আপনার ইন্টারনেটের গতির উপর নির্ভর করে ২-৫ মিনিট সময় নেবে।

### ধাপ ৬: কনফিগারেশন ফাইল সেটআপ করুন

`tailwind.config.js` ফাইল আপনার প্রজেক্ট রুটে কপি করুন।

### ধাপ ৭: ডেভেলপমেন্ট সার্ভার চালু করুন

```bash
npm start
```

আপনার ব্রাউজার স্বয়ংক্রিয়ভাবে `http://localhost:3000` এ খুলবে।

### ধাপ ৮: পোর্টাল পরীক্ষা করুন

**শিক্ষার্থী লগইন:**
- রোল নম্বর: `747155`
- সেমিস্টার: `7`
- শিফট: `1`
- পাসওয়ার্ড: যেকোনো মান

**শিক্ষক লগইন:**
- পাসওয়ার্ড: `teacher123`

---

## ✨ Features Overview

✅ **Electrical Technology** branding in header  
✅ **Professional Login** with Roll Number validation  
✅ **Electric Theme** with animations  
✅ **36 Students** pre-loaded with real data  
✅ **7 Subjects** with teacher assignments  
✅ **Dark/Light Mode** toggle  
✅ **Bilingual Support** (English & Bengali)  
✅ **Responsive Design** for all devices  
✅ **Modern UI** with Tailwind CSS  
✅ **Smooth Animations** throughout  

---

## 🐛 Common Issues & Solutions

### Issue: npm command not found
**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart your computer
3. Try again

### Issue: Port 3000 already in use
**Solution:**
```bash
PORT=3001 npm start
```

### Issue: Module not found error
**Solution:**
```bash
npm install
npm start
```

### Issue: Styles not loading
**Solution:**
```bash
npm install -D tailwindcss postcss autoprefixer
npm start
```

### Issue: Blank page in browser
**Solution:**
1. Press F12 to open Developer Tools
2. Check the Console tab for errors
3. Restart the development server

---

## 📱 Demo Credentials

**All Available Roll Numbers:**
```
747155, 747157, 747158, 747161, 747162, 747168, 747173, 747180,
747189, 747192, 747194, 747195, 747201, 747202, 747205, 747213,
747217, 747218, 747226, 747228, 747229, 747231, 747235, 747236,
747237, 747253, 747257, 747258, 747266, 747267, 747270, 747277,
747286, 747288, 747303, 747306
```

**All Teachers:**
- Sohel Molla
- Hanida Akter
- Md. Mostarum Hosen
- Tasfiqur Rahman
- Rabiul Islam

---

## 🎯 Next Steps After Setup

1. **Explore Features**
   - Login as student
   - Toggle Dark/Light mode
   - Switch language (English/Bengali)
   - Navigate all pages

2. **Customize Content**
   - Edit student names
   - Update teacher information
   - Modify subjects
   - Change colors

3. **Deploy Online**
   - Push to GitHub
   - Enable GitHub Pages
   - Share live link

4. **Add More Features**
   - Implement backend
   - Add database
   - Enable real login
   - Create APIs

---

## 📚 File Structure Explained

```
App.jsx (1,500+ lines)
├── State Management
│   ├── Login state
│   ├── User type (student/teacher)
│   ├── Theme (dark/light)
│   └── Language (en/bn)
├── Login Component
│   ├── User type selection
│   ├── Form inputs
│   ├── Validation
│   └── Error handling
├── Dashboard Component
│   ├── Statistics cards
│   ├── Quick actions
│   └── Navigation menu
└── Styling & Animations
    ├── Electric theme effects
    ├── Smooth transitions
    └── Loading animations

index.html
├── Meta tags
├── Loading animation
└── Root div for React

index.css
├── Tailwind directives
├── Custom animations
├── Glass morphism
└── Responsive design

package.json
├── React & React DOM
├── Tailwind CSS
├── Lucide Icons
└── Build scripts
```

---

## 🚀 Deployment to GitHub Pages

### Step 1: Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 2: Update package.json
Change the homepage field:
```json
"homepage": "https://yourusername.github.io/electrical-technology-portal/"
```

### Step 3: Create GitHub Repository
1. Go to https://github.com/new
2. Create repository named `electrical-technology-portal`
3. Keep it public

### Step 4: Push Code to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Electrical Technology Portal"
git branch -M main
git remote add origin https://github.com/yourusername/electrical-technology-portal.git
git push -u origin main
```

### Step 5: Deploy
```bash
npm run deploy
```

### Step 6: Enable GitHub Pages
1. Go to repository Settings
2. Find "Pages" section
3. Select `gh-pages` branch
4. Save

Your portal will be live at: `https://yourusername.github.io/electrical-technology-portal/`

---

## 📞 Troubleshooting Support

### Check Console Errors
1. Press F12 in browser
2. Click "Console" tab
3. Look for red error messages
4. Copy the error and search on Stack Overflow

### Common Error Solutions
- **ENOENT:** File not found → Check file paths
- **Module not found:** Missing dependency → Run `npm install`
- **Port in use:** Another app using port 3000 → Use `PORT=3001 npm start`
- **EACCES:** Permission denied → Run as administrator

---

## 🎓 Learning Resources

- **React:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Lucide Icons:** https://lucide.dev/
- **GitHub Pages:** https://pages.github.com/
- **JavaScript:** https://javascript.info/

---

## ✅ Verification Checklist

After successful setup:
- ✅ npm install completed without errors
- ✅ npm start runs without errors
- ✅ Login page displays correctly
- ✅ Can login with Roll 747155
- ✅ Dark/Light mode toggle works
- ✅ Language toggle works
- ✅ All pages load without errors
- ✅ No errors in browser console (F12)
- ✅ Responsive on mobile/tablet
- ✅ Electric theme animations visible

---

## 📊 Version Information

- **Version:** 2.0.0
- **Release Date:** April 2026
- **Status:** Production Ready ✅
- **React Version:** 18.2.0
- **Node.js Minimum:** v16.0.0
- **Supported Browsers:** All modern browsers

---

## 🎉 Success!

Congratulations! You now have a professional Electrical Technology Portal running locally.

**Next:** Follow the deployment guide to put it online!

---

**Made with ⚡ by Md. Ariful Islam**  
**Faridpur Polytechnic Institute | Electrical Technology | Semester 7**
