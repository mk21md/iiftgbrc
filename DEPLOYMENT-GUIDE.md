# 🚀 GBRC 2026 Website - Deployment Guide for myorbit.in

## 📁 File Structure

```
/public/
├── index-standalone.html    # Main homepage (rename to index.html)
└── form.html               # Paper submission page
```

---

## 🌐 How URLs Work on myorbit.in

When you deploy to **myorbit.in**, the `/public` folder files map to URLs like this:

| File Path                    | URL Accessed                |
|------------------------------|----------------------------|
| `/public/index.html`         | `https://myorbit.in/`      |
| `/public/form.html`          | `https://myorbit.in/form.html` OR `https://myorbit.in/form` |

---

## 📝 Deployment Steps

### **Step 1: Prepare Files**

1. **Rename the main file:**
   ```
   index-standalone.html → index.html
   ```

2. **Your final structure:**
   ```
   /public/
   ├── index.html      (main homepage with splash screen)
   └── form.html       (paper submission page)
   ```

### **Step 2: Deploy to GitHub Pages**

#### **Option A: Using GitHub Web Interface**

1. Go to your GitHub repository
2. Navigate to Settings → Pages
3. Under "Source", select your branch (usually `main`)
4. Select folder: `/public` or root (depending on structure)
5. Click "Save"
6. GitHub will give you a URL like: `https://yourusername.github.io/repo-name/`

#### **Option B: Using Git Commands**

```bash
# Navigate to your project
cd your-project-folder

# Add files
git add public/index.html public/form.html

# Commit changes
git commit -m "Deploy GBRC 2026 website"

# Push to GitHub
git push origin main
```

### **Step 3: Connect Custom Domain (myorbit.in)**

1. **In GitHub Repository Settings:**
   - Go to Settings → Pages
   - Under "Custom domain", enter: `myorbit.in`
   - Click "Save"

2. **In Your Domain Registrar (where you bought myorbit.in):**
   
   Add these DNS records:

   | Type  | Name | Value                          |
   |-------|------|--------------------------------|
   | A     | @    | 185.199.108.153               |
   | A     | @    | 185.199.109.153               |
   | A     | @    | 185.199.110.153               |
   | A     | @    | 185.199.111.153               |
   | CNAME | www  | yourusername.github.io        |

3. **Enable HTTPS:**
   - In GitHub Pages settings, check "Enforce HTTPS"

4. **Wait 24-48 hours** for DNS propagation

---

## 🔗 Navigation Between Pages

### **How Users Access Pages:**

1. **Homepage:**
   ```
   https://myorbit.in/
   ```
   Shows splash screen → main website

2. **Paper Submission Form:**
   ```
   https://myorbit.in/form.html
   OR
   https://myorbit.in/form
   ```

### **Linking Between Pages:**

✅ **Already configured in your files:**

- **From index.html to form.html:**
  - All "Submit Your Paper" buttons redirect to `/form.html`
  - Floating action button (FAB) redirects to `/form.html`

- **From form.html to index.html:**
  - "← Back to Home" button links to `/`

---

## 🎨 Features Included

### **✨ Splash Screen (Both Pages)**
- 2-second animated splash with GBRC logo
- Smooth fade in/out transitions
- Responsive design

### **🏠 Homepage (index.html)**
- Full conference website with all sections
- Desktop sidebar navigation
- Mobile hamburger menu
- Floating action button for quick paper submission
- Smooth scroll between sections

### **📄 Form Page (form.html)**
- Paper submission links
- Important timelines
- Registration fees info
- Back to home button

---

## 🛠️ Testing Before Deployment

### **1. Test Locally:**

Open files directly in browser:
```
file:///path/to/public/index.html
file:///path/to/public/form.html
```

### **2. Test Links:**
- Click "Submit Your Paper" → should go to form.html
- Click "Back to Home" → should return to index.html

### **3. Test Responsiveness:**
- Desktop (1920px)
- Tablet (768px)
- Mobile (375px)

---

## 📊 Alternative Deployment Options

### **Option 1: Netlify (Easiest)**

1. Drag & drop `/public` folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Get instant URL: `https://random-name.netlify.app`
3. Connect custom domain in Netlify settings

### **Option 2: Vercel**

```bash
npm install -g vercel
cd public
vercel --prod
```

### **Option 3: Traditional Web Hosting**

1. Upload files via FTP/cPanel
2. Place in `public_html` folder:
   ```
   public_html/
   ├── index.html
   └── form.html
   ```

---

## 🔍 Troubleshooting

### **Issue: Links Don't Work**

**Problem:** Clicking "Submit Your Paper" shows 404

**Solution:** 
- Make sure `form.html` is in the same directory as `index.html`
- Check file names are exactly `index.html` and `form.html` (case-sensitive)

### **Issue: Splash Screen Doesn't Hide**

**Problem:** Splash screen stays forever

**Solution:**
- Check browser console for JavaScript errors
- Ensure JavaScript is enabled
- Try hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)

### **Issue: Custom Domain Not Working**

**Problem:** myorbit.in shows error

**Solution:**
- Wait 24-48 hours for DNS propagation
- Check DNS records are correct
- Verify GitHub Pages is enabled

---

## 📞 Support Resources

- **GitHub Pages Docs:** https://docs.github.com/pages
- **Custom Domain Guide:** https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

---

## ✅ Pre-Deployment Checklist

- [ ] Renamed `index-standalone.html` to `index.html`
- [ ] Both files are in `/public` folder
- [ ] Tested links between pages
- [ ] Tested on mobile and desktop
- [ ] Committed files to Git
- [ ] Pushed to GitHub
- [ ] Enabled GitHub Pages
- [ ] Added custom domain (if applicable)
- [ ] Enabled HTTPS

---

## 🎉 You're All Set!

Your GBRC 2026 website is ready to deploy with:
- ✅ Beautiful animated splash screen
- ✅ Complete conference website
- ✅ Paper submission page
- ✅ Responsive design
- ✅ Pure HTML/CSS/JS (no build tools needed)

**Access Your Site:**
```
https://myorbit.in/          → Homepage
https://myorbit.in/form      → Paper Submission
```

Good luck with your conference! 🚀
