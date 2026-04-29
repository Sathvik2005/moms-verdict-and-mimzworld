# 🚀 Quick Start: Testing the Mom-Friendly Design

## Start the Development Server

### Step 1: Install Dependencies (First Time Only)
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

You'll see:
```
  ▲ Next.js 16.2.4
  - Local:        http://localhost:3000
  - Environments: .env.local
```

### Step 3: Open in Browser
- **Desktop**: Visit [http://localhost:3000](http://localhost:3000)
- **Mobile**: Use DevTools (F12 → toggle device toolbar)

---

## Testing Checklist

### Visual Design ✅
- [ ] Soft pink header (instead of blue)
- [ ] Baby blue input section
- [ ] Warm cream tips/hints
- [ ] Soft green/red for pros/cons
- [ ] All text is readable (dark gray on light backgrounds)

### Animations 🎬
- [ ] Page fade-in on load
- [ ] Header slides down smoothly
- [ ] Buttons scale up on hover
- [ ] Cards have soft shadows
- [ ] Language toggle is smooth

### Responsiveness 📱
- [ ] **Mobile (375px)**: Single column, large touch targets
- [ ] **Tablet (768px)**: Two-column layout
- [ ] **Desktop (1024px+)**: Full layout with whitespace

### Functionality ⚙️
- [ ] ReviewInput form accepts text
- [ ] "Add Another Review" adds new input
- [ ] Submit button is prominent (pink)
- [ ] Loading state shows hourglass emoji
- [ ] Verdict displays in baby blue box
- [ ] Evidence toggle shows/hides quotes

### Language Toggle 🌍
- [ ] English button active (baby blue background)
- [ ] Arabic button inactive (warm cream background)
- [ ] Click English → stays as is
- [ ] Click Arabic → output switches to Arabic (if available)

---

## Testing with Sample Data

### Use Built-in Sample Reviews

Edit `ReviewInput.tsx` temporarily to pre-fill with test data:

```tsx
// Before form submission, in ReviewInput.tsx
const testReviews = [
  "Amazing product! My baby loves it and it's so easy to clean.",
  "Great quality for the price. Arrived quickly.",
  "Not as described in the pictures. Expected better materials.",
  "Mixed feelings. Good design but broke after 2 weeks."
];

// Then map to form fields for testing
```

Or paste these manually in the form:
```
1. "Amazing product! Arrived quickly and baby loves it."
2. "Good quality but a bit pricey."
3. "Not what I expected. Some quality issues."
4. "Best purchase I've made! Highly recommended."
```

Then click **✨ Get My Verdict**

---

## Debugging in Browser

### Chrome DevTools (F12)

**Console Tab**:
- Check for any JavaScript errors (should be none)
- Verify API calls to `/api/verdict`

**Network Tab**:
- Watch request to `/api/verdict`
- Check response payload (should be valid JSON)

**Elements Tab**:
- Inspect CSS variables: Open `styles` → search for `--primary`
- Should see: `--primary: #FADADD;`

**Device Emulation**:
- Ctrl+Shift+M (or F12 → toggle device)
- Test iPhone 12/14/15 Pro
- Test iPad
- Test Pixel 7

---

## Common Issues & Fixes

### Issue: Colors look different than expected
**Fix**: 
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check DevTools → check computed colors

### Issue: Animations don't work
**Fix**:
- Ensure GPU acceleration is on (DevTools → Rendering)
- Check for browser extensions blocking animations
- Try in incognito mode

### Issue: Arabic output not showing
**Fix**:
- Verify `/api/verdict` endpoint returns Arabic field
- Check `VerdictDisplay.tsx` for language selection logic
- Check console for errors

### Issue: Form submission hangs
**Fix**:
- Check Network tab to see API response time
- Verify Groq/OpenRouter API keys in `.env.local`
- Check API rate limits

---

## Environment Variables Needed

Create `.env.local` file with:

```env
# One of these LLM providers
GROQ_API_KEY=your_groq_key
# OR
OPENROUTER_API_KEY=your_openrouter_key

# Optionally customize model
LLM_MODEL=mixtral-8x7b-32768  # for Groq
# LLM_MODEL=openrouter/model-name  # for OpenRouter
```

---

## Testing the Verdict Output

### Expected Flow:
1. Enter product reviews → Click "Get My Verdict"
2. Loading animation shows ⏳
3. After ~5-10 seconds, verdict appears
4. Color-coded header (green/yellow/red)
5. "Bottom Line" recommendation in baby blue
6. "What Moms Loved" in green (pros)
7. "Concerns" in red (cons)
8. "IMPORTANT SAFETY NOTES" in warm cream

### Example Positive Verdict:
```
✅ Overall, moms are very happy with this product

Bottom Line
Our recommendation is YES

What Moms Loved
- Easy to use and clean
- Great value for money
- Baby loves it

IMPORTANT SAFETY NOTES
- Ensure proper assembly
- Not for children under 3 months
```

---

## Performance Monitoring

### Check Build Time:
```bash
npm run build
```

Should complete in ~9-11 seconds with:
- TypeScript check: ~9s
- Page generation: ~3-4s
- Route optimization: <1s

### Check Runtime:
- Open DevTools → Performance tab
- Reload page
- Should show smooth 60fps animations
- No janky scrolling

---

## Customization Notes

### To Change Colors:
Edit `app/globals.css` → `:root` section:
```css
:root {
  --primary: #FADADD;  /* Soft pink - change this */
  --secondary: #D6EAF8; /* Baby blue - or this */
  /* ... */
}
```

Then all components automatically update (CSS variables!)

### To Change Copy/Tone:
Edit component files:
- `app/page.tsx` → headings and labels
- `app/components/ReviewInput.tsx` → input labels
- `app/components/VerdictDisplay.tsx` → verdict messages

---

## Next Steps

After visual testing:
1. ✅ Verify design matches mockups
2. ✅ Test with real product reviews
3. ✅ Gather feedback from test mothers
4. ✅ Make adjustments based on feedback
5. ✅ Deploy to production

---

## Stopping the Server

In terminal: **Ctrl+C**

---

**🍼 Now test away! Let's make sure our mom-friendly design looks perfect.**
