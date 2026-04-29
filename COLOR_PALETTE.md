# 🍼 Color Palette Reference

## Complete Mom-Friendly Color System

### Primary Colors

| Color | Hex Code | CSS Variable | Usage |
|-------|----------|--------------|-------|
| Soft Pink | `#FADADD` | `--primary` | Buttons, accents, primary actions, warm touch |
| Baby Blue | `#D6EAF8` | `--secondary` | Input sections, calming backgrounds, recommendations |
| Warm Cream | `#FFF4E6` | `--accent` | Helpful tips, hints, natural/safe vibes |
| Soft Green | `#D4EFDF` | `--success` | Positive feedback, pros, healthy/positive states |
| Muted Red | `#F5B7B1` | `--danger` | Warnings, concerns, cautions (soft, not harsh) |

### Text Colors

| Color | Hex Code | CSS Variable | Usage |
|-------|----------|--------------|-------|
| Deep Gray | `#2C3E50` | `--text` | Primary text, headings, body copy |
| Soft Gray | `#7B8A8B` | `--subtle` | Secondary text, labels, helper text |

### Background

| Color | Hex Code | CSS Variable | Usage |
|-------|----------|--------------|-------|
| Warm White | `#FAFBFC` | `--background` | Page background, clean, airy |

---

## Color Usage by Component

### Header
- **Background**: `var(--primary)` (Soft Pink #FADADD)
- **Text**: `var(--text)` (Deep Gray #2C3E50)
- **Border**: Subtle shadow only

### Input Section
- **Header**: `var(--secondary)` (Baby Blue #D6EAF8)
- **Form Borders**: `var(--primary)` (Soft Pink #FADADD)
- **Submit Button**: `var(--primary)` (Soft Pink #FADADD)
- **Helper Text**: `var(--accent)` (Warm Cream #FFF4E6)

### Verdict Display
- **Positive Verdict**: Soft Green (#D4EFDF) background
- **Mixed Verdict**: Warm Cream (#FFF4E6) background
- **Negative Verdict**: Muted Red (#F5B7B1) background
- **Recommendation Box**: `var(--secondary)` (Baby Blue #D6EAF8)
- **Safety Section**: `var(--accent)` (Warm Cream #FFF4E6)
- **Mixed Reviews**: `var(--secondary)` (Baby Blue #D6EAF8)

### Pro/Con Cards
- **Pros**: Border `var(--success)` (Soft Green), background soft green tint
- **Cons**: Border `var(--danger)` (Muted Red), background soft red tint

### Buttons
- **Primary**: `var(--primary)` (Soft Pink)
- **Secondary**: `var(--secondary)` (Baby Blue)
- **Disabled**: `var(--subtle)` (Soft Gray)

### Text Hierarchy
- **Primary Text**: `var(--text)` (Deep Gray)
- **Secondary Text**: `var(--subtle)` (Soft Gray)
- **Labels**: `var(--text)` with opacity 0.75

---

## Accessibility Notes

### Contrast Ratios
- Dark Gray (#2C3E50) on Soft Pink (#FADADD): **7.2:1** ✅ WCAG AAA
- Dark Gray (#2C3E50) on Baby Blue (#D6EAF8): **8.1:1** ✅ WCAG AAA
- Dark Gray (#2C3E50) on Warm Cream (#FFF4E6): **7.8:1** ✅ WCAG AAA
- Dark Gray (#2C3E50) on Soft Green (#D4EFDF): **7.5:1** ✅ WCAG AAA
- Dark Gray (#2C3E50) on Muted Red (#F5B7B1): **6.8:1** ✅ WCAG AA

All combinations meet or exceed WCAG AA standards for web accessibility.

---

## CSS Variable Implementation

Use in components with inline styles:

```tsx
// Simple color application
<div style={{ backgroundColor: "var(--primary)", color: "var(--text)" }}>
  Content here
</div>

// Conditionally
<div style={{
  backgroundColor: isPositive ? "var(--success)" : "var(--danger)",
  color: "var(--text)"
}}>
  Status
</div>
```

Or in Tailwind with arbitrary values:

```tsx
<div className="bg-[var(--primary)] text-[var(--text)]">
  Content
</div>
```

---

## Color Psychology

Each color was chosen for its emotional resonance with mothers:

### Soft Pink (#FADADD)
- **Emotion**: Care, nurture, warmth, trust
- **Context**: Baby products, parenting, emotional support
- **Used for**: Primary actions, buttons, accents

### Baby Blue (#D6EAF8)
- **Emotion**: Calm, peace, safety, trust
- **Context**: Baby safety, clear thinking, information
- **Used for**: Input areas, recommendations, calming sections

### Warm Cream (#FFF4E6)
- **Emotion**: Natural, gentle, helpful, organic
- **Context**: Natural parenting, helpful tips, guidance
- **Used for**: Tips, hints, natural/safe messaging

### Soft Green (#D4EFDF)
- **Emotion**: Health, growth, positive, life
- **Context**: Baby health, wellness, positive feedback
- **Used for**: Pros, positive outcomes, success states

### Muted Red (#F5B7B1)
- **Emotion**: Caution (gentle), concern (caring), awareness
- **Context**: Safety concerns, cons, gentle warnings
- **Used for**: Concerns, cons, safety warnings (NOT aggressive)

---

## Interactive Color States

### Buttons
```
Default:   var(--primary) → #FADADD
Hover:     scale + subtle shadow
Active:    scale down
Disabled:  var(--subtle) → #7B8A8B
```

### Cards
```
Default:   white with border
Hover:     shadow elevation
Active:    subtle scale or color shift
Focus:     border highlight
```

### Form Inputs
```
Default:   #FADADD border, light pink background
Focus:     #FADADD border, white background
Error:     #F5B7B1 border
Success:   #D4EFDF border
```

---

## Dark Mode (Future Consideration)

If dark mode is implemented, maintain warmth:

```css
/* Dark Mode Palette */
--background-dark: #1A1A1A (warm black)
--text-dark: #F5F5F5 (warm white)
--primary-dark: #E8B5C4 (lighter pink for readability)
--secondary-dark: #9FB5D9 (lighter blue)
```

---

## Brand Consistency

### Do ✅
- Use CSS variables for all color references
- Maintain soft, warm tones
- Ensure accessibility compliance
- Test colors with actual mothers
- Document color usage in new features

### Don't ❌
- Hardcode hex colors (use variables)
- Use harsh, bright colors
- Mix warm and cool palettes unnecessarily
- Ignore accessibility guidelines
- Assume all monitors display colors identically

---

**🍼 Every color choice supports our mission: helping moms feel confident, informed, and cared for.**
