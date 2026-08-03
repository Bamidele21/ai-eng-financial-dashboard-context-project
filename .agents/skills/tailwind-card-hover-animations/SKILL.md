---
name: tailwind-card-hover-animations
description: Add polished hover animations to card components using Tailwind CSS. Use when the user asks for card hover effects, interactive cards, subtle motion on dashboards, animated cards, or Tailwind-based UI polish for card components.
license: MIT
metadata:
  author: ui-motion-skills
  version: "1.0.0"
---

# Tailwind Card Hover Animations

Use this skill to add intentional, lightweight hover interactions to card-style UI components.

## When to apply

Apply this skill when working on:
- Dashboard stat cards
- Feature cards
- Product/content preview cards
- Pricing or plan cards
- Any container using card-like visuals

Do not apply strong motion to:
- Critical form fields
- Dense data tables where motion can distract
- Components that already animate heavily

## Core Principles

1. Keep motion subtle and purposeful.
2. Animate transform and shadow first (GPU-friendly).
3. Use group hover for coordinated child animation.
4. Preserve keyboard parity with focus-visible states.
5. Respect reduced-motion preferences.

## Baseline Card Pattern

Use this as a default starter:

```html
<article
  class="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl focus-within:-translate-y-1 focus-within:shadow-xl motion-reduce:transform-none motion-reduce:transition-none"
>
  <h3 class="text-lg font-semibold text-slate-900">Revenue</h3>
  <p class="mt-2 text-slate-600">Monthly performance overview</p>
</article>
```

## Recommended Animation Tokens

- Lift: `hover:-translate-y-1` or `hover:-translate-y-0.5`
- Scale (small): `hover:scale-[1.01]`
- Shadow: `hover:shadow-lg` or `hover:shadow-xl`
- Border emphasis: `hover:border-slate-300`
- Timing: `duration-200` to `duration-300`
- Easing: `ease-out`

Preferred transition utility:

```html
class="transition-all duration-300 ease-out"
```

If you need tighter control:

```html
class="transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out"
```

## Group Hover for Inner Elements

Animate icon/text accents when the card is hovered:

```html
<article class="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
  <div class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors duration-300 group-hover:bg-sky-100 group-hover:text-sky-700">
    <!-- icon -->
  </div>

  <h3 class="mt-4 text-base font-semibold text-slate-900">Net Profit</h3>
  <p class="mt-1 text-sm text-slate-600">Compared with last month</p>

  <span class="mt-4 inline-block text-sm font-medium text-sky-700 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
    View details
  </span>
</article>
```

## Image Card Pattern

Use slight media zoom for richer interaction:

```html
<article class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
  <div class="overflow-hidden">
    <img
      src="/placeholder.jpg"
      alt="Card media"
      class="h-44 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
    />
  </div>
  <div class="p-5">
    <h3 class="text-base font-semibold text-slate-900">Portfolio Segment</h3>
    <p class="mt-1 text-sm text-slate-600">Allocation trend and risk profile</p>
  </div>
</article>
```

## Accessibility and Motion Safety

Always include visible keyboard focus:

```html
class="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
```

Honor reduced motion:

```html
class="motion-reduce:transform-none motion-reduce:transition-none"
```

If hover reveals content, ensure keyboard users get it too via `focus-within` or `focus-visible` variants.

## Quick Do and Do Not

Do:
- Use subtle lift plus shadow as default.
- Keep animation durations consistent across cards.
- Pair hover styles with focus-visible styles.

Do not:
- Stack large translate, rotate, and scale on the same card.
- Use bouncy easing for enterprise dashboards.
- Hide essential information behind hover-only behavior.

## Output Checklist

Before finishing card animation changes, verify:
1. Hover interaction feels smooth, not jumpy.
2. Keyboard focus state is visible and equivalent.
3. Motion-reduce users are not forced into animation.
4. Card remains readable at rest and on hover.
5. Mobile experience still works where hover is unavailable.
