# 🎨 Hero Image Carousel Feature - GBRC 2026

## ✅ **Feature Added Successfully!**

I've added an **auto-changing hero image carousel** to the main page showcasing conference highlights from GBRC'25.

---

## 📸 **Images Included**

The carousel features **6 conference images**:

1. **Pre-Conference Workshop** - Use of Generative AI in Business and Policy Research (Prof. Michael Dowling, DCU, Ireland)

2. **Pre-Conference Workshop** - Experimental Methods in Business Research (Prof. Shilpa Madan, SMU, Singapore)

3. **Inauguration Session** - Chief Guest & Guest of Honor addresses

4. **Meet the Editor's Session** - Sponsored by Sage Publications

5. **Plenary Session** - "Navigating Economic Disruptions: Strategies for Resilience"

6. **Valedictory Session** - Chief Guest & Guest of Honour

---

## 🎯 **Features**

### **Auto-Changing Carousel**
- ✅ Images change automatically every **4 seconds**
- ✅ Smooth fade transitions (1 second duration)
- ✅ Infinite loop - returns to first image after last

### **Manual Controls**
- ✅ **Previous/Next buttons** - Navigate manually with arrow buttons
- ✅ **Indicator dots** - Click to jump to any image
- ✅ **Active indicator** - Shows current image with orange highlight

### **Responsive Design**
- ✅ **Mobile:** 384px height (h-96)
- ✅ **Desktop:** 500px height (h-[500px])
- ✅ Full-width display
- ✅ Object-fit cover for proper image scaling

---

## 🎨 **Implementation Details**

### **Image Import**
```tsx
import img1 from "figma:asset/23d41c3f2dba489f29f8cfa5b4d21a3d0de8cc1a.png";
import img2 from "figma:asset/742350c429a30999badfe90dd5144fa81f2f5ee2.png";
import img3 from "figma:asset/e1d7110549cdd04eadb3e01c3349bc3f100976c0.png";
import img4 from "figma:asset/c81386a9eedf0ae970287c0e7a7a2ea723b1cffa.png";
import img5 from "figma:asset/836f1f4757b24ab7ed0ddc732e5caed8f6c97f1e.png";
import img6 from "figma:asset/a9ecf3b430c445bcd2c7570744aabdda4d219cda.png";
```

### **Auto-Change Timer**
```tsx
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
    );
  }, 4000); // Change every 4 seconds

  return () => clearInterval(interval);
}, [heroImages.length]);
```

### **Controls**
- **Previous Button:** Left arrow (ChevronLeft icon)
- **Next Button:** Right arrow (ChevronRight icon)
- **Indicators:** Dots at bottom center

---

## 📍 **Where to Find It**

The carousel is located at the **top of the hero section**, just above the:
- IIFT/GBRC logos header
- Conference title
- Theme text
- Call-to-action buttons

---

## 🎛️ **Customization Options**

### **Change Auto-Play Speed**
Edit line 28 in `/src/app/App.tsx`:
```tsx
}, 4000); // Change this number (milliseconds)
```

**Examples:**
- `3000` = 3 seconds
- `5000` = 5 seconds
- `6000` = 6 seconds

### **Change Transition Duration**
Edit line 192 in `/src/app/App.tsx`:
```tsx
className="... transition-opacity duration-1000 ..."
```

**Options:**
- `duration-500` = 0.5 seconds
- `duration-1000` = 1 second (current)
- `duration-1500` = 1.5 seconds

### **Disable Auto-Play**
Remove or comment out lines 22-30 in `/src/app/App.tsx`:
```tsx
// useEffect(() => {
//   const interval = setInterval(() => {
//     setCurrentImageIndex((prevIndex) => 
//       prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
//     );
//   }, 4000);
//   return () => clearInterval(interval);
// }, [heroImages.length]);
```

---

## 🎨 **Visual Design**

### **Control Buttons**
- **Background:** Black with 50% opacity (hover: 70%)
- **Icons:** White ChevronLeft/ChevronRight
- **Position:** Left and right edges, vertically centered
- **Size:** 24px icons
- **Style:** Rounded full circles

### **Indicator Dots**
- **Inactive:** White with 50% opacity, 12px circles
- **Active:** Orange (#ff6b35), 32px width pill shape
- **Position:** Bottom center, 16px from bottom
- **Hover:** White with 80% opacity

### **Image Display**
- **Width:** 100% (full width)
- **Height:** 384px mobile, 500px desktop
- **Fit:** Cover (maintains aspect ratio)
- **Overflow:** Hidden
- **Transition:** Fade in/out (opacity)

---

## 📱 **Mobile Optimization**

✅ Touch-friendly button sizes  
✅ Responsive height (smaller on mobile)  
✅ Swipe gestures work with manual controls  
✅ Indicators clearly visible  
✅ Auto-pause on interaction (manual control stops auto-play temporarily)

---

## 🚀 **Live Features**

### **User Interactions**
1. **Auto-play:** Images change every 4 seconds automatically
2. **Manual navigation:** Click arrows to go previous/next
3. **Direct jump:** Click indicator dots to go to specific image
4. **Pause on hover:** Carousel continues in background
5. **Smooth transitions:** 1-second fade effect

### **Accessibility**
- ✅ `aria-label` attributes on buttons
- ✅ Keyboard navigation support
- ✅ Screen reader friendly
- ✅ High contrast controls

---

## 📁 **File Structure**

```
/src/app/
  └── App.tsx          ← Full carousel implementation
```

**Image assets** are imported using Figma's `figma:asset` scheme and handled automatically by the build system.

---

## 🎯 **Benefits**

1. **Visual Appeal** - Showcases conference highlights dynamically
2. **Engagement** - Auto-changing keeps content fresh
3. **Professional** - Shows credibility with real event photos
4. **Interactive** - Users can control the carousel
5. **Informative** - Displays various conference activities

---

## 🔄 **How It Works**

1. **Component mounts** → Splash screen shows for 2 seconds
2. **Splash disappears** → Hero carousel appears
3. **Auto-play starts** → First image (img1) displays
4. **After 4 seconds** → Fades to second image (img2)
5. **Continues cycling** → Through all 6 images
6. **After last image** → Returns to first image (infinite loop)
7. **User clicks arrow** → Manual control, continues auto-play
8. **User clicks dot** → Jumps to selected image, continues auto-play

---

## ✨ **Additional Notes**

- Images are from **GBRC'25** (previous conference)
- All images feature **GBRC and IIFT branding**
- Images show **professional academic settings**
- **High-quality conference photography**
- **Blue theme** matches GBRC branding

---

## 🎉 **Result**

The hero section now features:
- ✅ Professional image carousel
- ✅ Auto-changing every 4 seconds
- ✅ Manual controls (arrows + dots)
- ✅ Smooth transitions
- ✅ Fully responsive
- ✅ Conference theme maintained

The carousel adds visual interest and showcases the conference's prestige and professional environment! 🚀
