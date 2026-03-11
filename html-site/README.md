# 🚀 GBRC 2026 - Pure HTML Website for myorbit.in

## ✅ READY TO DEPLOY - NO BUILD REQUIRED!

This folder contains **pure HTML/CSS/JavaScript** files that work on ANY web hosting.

---

## 📁 Files in This Folder

```
/html-site/
├── index.html          ← Homepage with splash screen
├── form.html           ← Paper submission page
└── README.md           ← This file
```

---

## 🌐 How URLs Will Work on myorbit.in

```
https://myorbit.in/              → index.html (Homepage)
https://myorbit.in/form.html     → form.html (Submission page)
https://myorbit.in/form          → form.html (also works)
```

---

## 🚀 Deployment Instructions

### **Method 1: GitHub Pages (Recommended)**

#### **Step 1: Create a New Repository**
1. Go to GitHub.com
2. Click "New Repository"
3. Name it: `gbrc-2026` (or any name)
4. Make it **Public**
5. Click "Create repository"

#### **Step 2: Upload Files**

**Option A: Via GitHub Website**
1. Click "uploading an existing file"
2. Drag `index.html` and `form.html` into the upload box
3. Click "Commit changes"

**Option B: Via Git Command Line**
```bash
# Initialize git in this folder
cd html-site
git init

# Add files
git add index.html form.html

# Commit
git commit -m "Initial commit - GBRC 2026 website"

# Connect to GitHub (replace YOUR-USERNAME and REPO-NAME)
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git

# Push
git branch -M main
git push -u origin main
```

#### **Step 3: Enable GitHub Pages**
1. Go to your repository Settings
2. Click "Pages" in the left sidebar
3. Under "Source", select: **main** branch
4. Folder: **/ (root)**
5. Click "Save"
6. Wait 1-2 minutes

Your site will be live at: `https://YOUR-USERNAME.github.io/REPO-NAME/`

#### **Step 4: Connect Custom Domain (myorbit.in)**

**In GitHub:**
1. Go to Settings → Pages
2. Under "Custom domain", type: `myorbit.in`
3. Click "Save"
4. Check "Enforce HTTPS" (after DNS is configured)

**In Your Domain Registrar:**

Add these DNS records for `myorbit.in`:

| Type  | Name/Host | Value/Points To        | TTL  |
|-------|-----------|------------------------|------|
| A     | @         | 185.199.108.153       | 3600 |
| A     | @         | 185.199.109.153       | 3600 |
| A     | @         | 185.199.110.153       | 3600 |
| A     | @         | 185.199.111.153       | 3600 |
| CNAME | www       | YOUR-USERNAME.github.io | 3600 |

**Wait 24-48 hours for DNS to propagate.**

Test with: `https://myorbit.in/`

---

### **Method 2: Netlify (Easiest!)**

1. Go to [app.netlify.com](https://app.netlify.com)
2. Sign up (free)
3. Click "Add new site" → "Deploy manually"
4. Drag the `/html-site` folder into the upload box
5. Done! You get a URL like `https://random-name.netlify.app`

**To connect myorbit.in:**
1. Click "Domain settings"
2. Click "Add custom domain"
3. Enter: `myorbit.in`
4. Follow DNS instructions (Netlify provides them)

---

### **Method 3: Traditional Web Hosting (cPanel, etc.)**

1. Log into your hosting control panel
2. Navigate to File Manager
3. Go to `public_html` folder
4. Upload `index.html` and `form.html`
5. Done! Visit `https://myorbit.in/`

---

## ✅ Testing Checklist

Before deploying, test locally:

- [ ] Open `index.html` in browser
- [ ] Splash screen appears for 2 seconds
- [ ] Main content loads after splash
- [ ] Click "Submit Your Paper" button
- [ ] Should navigate to `form.html`
- [ ] Click "← Back to Home" button
- [ ] Should return to `index.html`
- [ ] Test on mobile (resize browser)

---

## 🎨 Features Included

### **Both Pages:**
✅ 2-second animated splash screen  
✅ GBRC logo with pulse animation  
✅ Smooth fade transitions  
✅ Fully responsive design  
✅ No external dependencies  

### **index.html (Homepage):**
✅ Conference information  
✅ Important dates  
✅ Venue details  
✅ Contact information  
✅ Links to submission form  

### **form.html (Submission Page):**
✅ Paper submission link (Google Form)  
✅ Poster submission button  
✅ Doctoral colloquium button  
✅ Important timelines  
✅ Registration fees  
✅ Contact details  
✅ Back to home button  

---

## 🔧 Customization Guide

### **Change Conference Dates:**
Edit both `index.html` and `form.html`:
```html
<p class="date">22nd - 24th April, 2026</p>
```

### **Update Google Form Link:**
In `form.html`, find:
```html
<a href="https://docs.google.com/forms/d/e/1FAIpQLScFCTJFw-96rmCQbYTGgEisE0MoFpdkydpnKSmxW4Z8GHY_ow/viewform?usp=dialog" ...>
```
Replace with your form URL.

### **Change Splash Duration:**
In both files, find:
```javascript
setTimeout(function() {
    splashScreen.classList.add('hide');
    ...
}, 2000);  // ← Change this (milliseconds: 2000 = 2 seconds)
```

### **Change Colors:**
Find in `<style>` section:
```css
background: linear-gradient(135deg, #0a1e7d 0%, #1a3e9d 50%, #ff6b35 100%);
```
- `#0a1e7d` = Dark blue
- `#1a3e9d` = Medium blue
- `#ff6b35` = Orange

---

## 🆘 Troubleshooting

### **Problem: form.html shows 404 error**

**Causes:**
- Files not in the same folder
- File name is wrong (case-sensitive on some servers)

**Solution:**
- Ensure both `index.html` and `form.html` are in the root folder
- Check file names are exactly `index.html` and `form.html`

---

### **Problem: Splash screen doesn't disappear**

**Causes:**
- JavaScript disabled in browser
- Browser doesn't support modern CSS/JS

**Solution:**
- Enable JavaScript
- Try a different browser (Chrome, Firefox, Safari)
- Clear cache: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

### **Problem: Links don't work**

**Causes:**
- File paths are incorrect

**Solution:**
- Links use relative paths (`form.html`, `index.html`)
- Should work as long as files are in the same folder

---

### **Problem: Custom domain not working**

**Causes:**
- DNS not configured correctly
- DNS not propagated yet

**Solution:**
- Double-check DNS records
- Wait 24-48 hours
- Use https://dnschecker.org to check propagation

---

## 📞 Support

For GBRC 2026 Conference:
- **Email:** gbrc@iift.edu
- **Phone:** 011 39147226
- **Mobile:** +91-9818374009, 8126186152

---

## 🎉 You're Ready!

These files are **100% ready to deploy** with NO modifications needed!

Just upload to your hosting and visit:
```
https://myorbit.in/
```

Good luck with the conference! 🚀
