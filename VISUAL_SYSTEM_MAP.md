# 🎨 Visual Design System Map

## Component Architecture & Color Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    🍼 MOMS VERDICT                          │
│         Trusted insights from real moms                     │
│                                                             │
│             ╔══════════════════════════════════╗            │
│             ║   HEADER: Soft Pink (#FADADD)   ║            │
│             ╚══════════════════════════════════╝            │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   HERO SECTION                              │
│         Make Confident Buying Decisions                     │
│                                                             │
│  ┌──────────────────┐  ┌──────────────────┐               │
│  │ 📊 Evidence      │  │ 🛡️  Safety      │               │
│  │ Based            │  │ First             │               │
│  │ (Baby Blue)      │  │ (Soft Green)      │               │
│  └──────────────────┘  └──────────────────┘               │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│            REVIEW INPUT SECTION                             │
│         Share What Moms Are Saying                          │
│                                                             │
│   ╔══════════════════════════════════════════════════════╗  │
│   ║  Header: Baby Blue (#D6EAF8)                         ║  │
│   ╠══════════════════════════════════════════════════════╣  │
│   ║  Product Name (Optional)                             ║  │
│   ║  ┌──────────────────────────────────────────────┐    ║  │
│   ║  │ Input: Pink Border (#FADADD)                │    ║  │
│   ║  └──────────────────────────────────────────────┘    ║  │
│   ║                                                      ║  │
│   ║  Review 1:                                          ║  │
│   ║  ┌──────────────────────────────────────────────┐    ║  │
│   ║  │ Input: Pink Border (#FADADD)                │    ║  │
│   ║  └──────────────────────────────────────────────┘    ║  │
│   ║                                                      ║  │
│   ║  [+ Add Another Review] (Dashed Pink)               ║  │
│   ║                                                      ║  │
│   ║  💡 Quick Tip: Diverse reviews help!               ║  │
│   ║     (Background: Warm Cream #FFF4E6)               ║  │
│   ║                                                      ║  │
│   ║  [✨ Get My Verdict] (Pink Button #FADADD)          ║  │
│   ╚══════════════════════════════════════════════════════╝  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                           ↓
                    [⏳ Analyzing...]
                           ↓
┌─────────────────────────────────────────────────────────────┐
│           VERDICT DISPLAY (Outcome A: Positive)             │
│                                                             │
│   ╔══════════════════════════════════════════════════════╗  │
│   ║  ✅ Overall, moms are very happy with this product  ║  │
│   ║  Header: Soft Green (#D4EFDF)                        ║  │
│   ╚══════════════════════════════════════════════════════╝  │
│                                                             │
│   ╔══════════════════════════════════════════════════════╗  │
│   ║  🔵 Bottom Line                                      ║  │
│   ║  Our recommendation is YES                           ║  │
│   ║  Background: Baby Blue (#D6EAF8)                     ║  │
│   ╚══════════════════════════════════════════════════════╝  │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐   │
│   │ 🌿 What Moms Loved (Soft Green #D4EFDF)             │   │
│   │ • Easy to use and clean                             │   │
│   │ • Great value for money                             │   │
│   └─────────────────────────────────────────────────────┘   │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐   │
│   │ ⚠️ Concerns (Muted Red #F5B7B1)                     │   │
│   │ • May be slightly expensive                         │   │
│   │ • Limited color options                             │   │
│   └─────────────────────────────────────────────────────┘   │
│                                                             │
│   ╔══════════════════════════════════════════════════════╗  │
│   ║ 🍯 IMPORTANT SAFETY NOTES                            ║  │
│   ║ Background: Warm Cream (#FFF4E6)                     ║  │
│   ║                                                      ║  │
│   ║ ⚠️ Ensure proper assembly before use               ║  │
│   ║ ⚠️ Not for children under 3 months                 ║  │
│   ║ ⚠️ Check for recalls regularly                     ║  │
│   ╚══════════════════════════════════════════════════════╝  │
│                                                             │
│   [👁️ Show Sources]  |  How confident are we? 87%          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Alternative Verdict Outcome (Mixed)

```
┌─────────────────────────────────────────────────────────────┐
│           VERDICT DISPLAY (Outcome B: Mixed)                │
│                                                             │
│   ╔══════════════════════════════════════════════════════╗  │
│   ║  ⚡ Overall, moms had mixed experiences with this  ║  │
│   ║  Header: Warm Cream (#FFF4E6)                        ║  │
│   ╚══════════════════════════════════════════════════════╝  │
│                                                             │
│   ╔══════════════════════════════════════════════════════╗  │
│   ║  🔵 Bottom Line                                      ║  │
│   ║  It depends on your priorities                       ║  │
│   ║  Background: Baby Blue (#D6EAF8)                     ║  │
│   ╚══════════════════════════════════════════════════════╝  │
│                                                             │
│   ╔══════════════════════════════════════════════════════╗  │
│   ║  Mixed Reviews Detected (Baby Blue #D6EAF8)          ║  │
│   ║  Moms had different experiences with this product    ║  │
│   ╚══════════════════════════════════════════════════════╝  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Color Palette Reference

```
PRIMARY PALETTE
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│      │ │      │ │      │ │      │ │      │
│ Pink │ │ Blue │ │Cream │ │Green │ │  Red │
│#FADADD#D6EAF8#FFF4E6#D4EFDF#F5B7B1
│      │ │      │ │      │ │      │ │      │
└──────┘ └──────┘ └──────┘ └──────┘ └──────┘
Buttons  Sections Tips    Success Warnings

TEXT PALETTE
┌──────────────┐ ┌──────────────┐
│  Dark Gray   │ │  Soft Gray   │
│   #2C3E50    │ │   #7B8A8B    │
│ Primary Text │ │Secondary Text│
└──────────────┘ └──────────────┘
```

## Component Color Matrix

```
COMPONENT          PRIMARY      SECONDARY    ACCENT       USAGE
─────────────────────────────────────────────────────────────
Header             Pink         —            —            Always visible
Button Primary     Pink         —            —            Main actions
Button Secondary   —            Blue         —            Alternative
Input Borders      Pink         —            —            Form fields
Input Focus        —            —            White bg     Form interaction
Tips/Hints         —            —            Cream        Helper text
Pro/Cons Grid      Green        —            —            Positive items
Pro/Cons Grid      Red          —            —            Negative items
Verdict Positive   Green        —            —            Good outcome
Verdict Mixed      Cream        —            —            Neutral outcome
Verdict Negative   Red          —            —            Caution needed
Safety Section     —            —            Cream        Important info
Recommendation     —            Blue         —            Key takeaway
Mixed Reviews      —            Blue         —            Context needed
Disabled State     Gray         —            —            Inactive
Language Toggle    Blue/Cream   —            —            Selection state
```

## Animation Flow

```
PAGE LOAD
  ↓
fadeIn (0.4s) ← Smooth entrance
  ↓
Header slideInDown (0.5s) ← Welcome signal
  ↓
Cards appear (staggered)
  ↓
USER INTERACTION
  ↓
Button hover: scale(1.05) + shadow
  ↓
Input focus: border color change + bg white
  ↓
Submit click: disabled, loading spinner appears
  ↓
VERDICT ARRIVES
  ↓
fadeIn (0.4s) ← Smooth reveal
  ↓
Cards scale + shadow (entrance)
  ↓
Confidence bar fills (gradient animation)
```

## Responsive Breakpoints

```
MOBILE (< 768px)
┌──────────────┐
│   Header     │
├──────────────┤
│   Hero Text  │
├──────────────┤
│ Trust Card 1 │
│ Trust Card 2 │
│ Trust Card 3 │
├──────────────┤
│   Form       │
├──────────────┤
│   Verdict    │
│   (full      │
│   width)     │
└──────────────┘

TABLET (768px - 1024px)
┌───────────────────┐
│      Header       │
├─────────────┬─────┤
│ Hero Text   │     │
├─────────────┴─────┤
│ TC1  │ TC2  │ TC3 │
├───────────────────┤
│  Form (2 cols)    │
├────────┬──────────┤
│Verdict │Evidence  │
└────────┴──────────┘

DESKTOP (> 1024px)
┌──────────────────────────┐
│        Header            │
├──────────────────────────┤
│Hero Text     │ Trust Card│
│              │ TC1|TC2|3 │
├──────────────────────────┤
│        Form (wide)       │
├──────────────────────────┤
│Verdict Section           │
│ Pros   │   Cons   │Safety│
├──────────────────────────┤
│  Confidence + Evidence   │
└──────────────────────────┘
```

## Language Toggle States

```
ENGLISH MODE (Active)
┌────────────────────────────────┐
│ [English] [العربية]            │
│  Active: Baby Blue (#D6EAF8)    │
│  Inactive: Warm Cream (#FFF4E6) │
└────────────────────────────────┘
     ↓ Display English content

ARABIC MODE (Active)
┌────────────────────────────────┐
│ [English] [العربية]            │
│  Inactive: Warm Cream (#FFF4E6) │
│  Active: Baby Blue (#D6EAF8)    │
└────────────────────────────────┘
     ↓ Display Arabic content + RTL
```

## Verdict Type Decision Tree

```
                    VERDICT ANALYSIS
                         ↓
              ┌──────────────────────┐
              │ Positive Reviews > 60%
              └──────────────────────┘
                    ↓            ↓
                  YES            NO
                    ↓            ↓
            ✅ POSITIVE      ┌─────────┐
            (Green #D4EFDF) │ Safety  │
                            │Concerns?│
                            └─────────┘
                              ↓      ↓
                             YES     NO
                              ↓      ↓
                         ⚡ MIXED    ❌ NEGATIVE
                         (Cream)    (Red #F5B7B1)
                         (#FFF4E6)
```

---

**🍼 This design system creates a warm, trustworthy experience for mothers making purchasing decisions.**
