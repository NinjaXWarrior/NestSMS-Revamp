# GSAP ScrollTrigger + Lenis Scroll Glitch Fix

## Problems Identified

### 1. **Double RAF Loop Conflict** (Critical)

**Location**: `src/components/providers/smooth-scroll.tsx`

The smooth scroll provider was running **TWO** animation loops simultaneously:

- `gsap.ticker.add()` - GSAP's built-in ticker calling `lenis.raf()`
- `requestAnimationFrame()` - Manual RAF loop also calling `lenis.raf()`

**Impact**: This caused duplicate frame updates, leading to janky/stuttering animations during scroll, especially at pin points.

**Fix**: Removed the manual `requestAnimationFrame` loop and kept only the GSAP ticker integration (the recommended approach).

---

### 2. **Incorrect Scrub Value**

**Location**: `src/components/home/bulk-sms/DesktopCardStack.tsx`

Using `scrub: 1` added a 1-second smoothing delay to ScrollTrigger animations, which conflicted with Lenis's own built-in smoothing (duration: 1.2).

**Impact**: Double smoothing caused laggy, delayed responses during card transitions.

**Fix**: Changed to `scrub: true` for immediate, frame-perfect synchronization.

---

### 3. **High anticipatePin Value**

**Location**: `src/components/home/bulk-sms/DesktopCardStack.tsx`

`anticipatePin: 1` was pre-calculating pin positions too aggressively, causing conflicts with Lenis's smooth scroll calculations.

**Impact**: Glitches and jumps when entering/exiting the pinned section.

**Fix**: Reduced to `anticipatePin: 0` for better compatibility with smooth scrolling.

---

### 4. **Missing Initialization Delay**

**Location**: `src/components/home/bulk-sms/DesktopCardStack.tsx`

ScrollTrigger was initializing before Lenis was fully ready.

**Impact**: Incorrect scroll position calculations on initial load.

**Fix**: Added 100ms delay before initializing ScrollTrigger animations.

---

## Changes Made

### File: `src/components/providers/smooth-scroll.tsx`

**Before**:

```typescript
// Using BOTH gsap.ticker AND requestAnimationFrame (WRONG!)
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

function raf(time: number) {
  lenis.raf(time);
  rafIdRef.current = requestAnimationFrame(raf);
}
rafIdRef.current = requestAnimationFrame(raf);
```

**After**:

```typescript
// Using ONLY gsap.ticker (CORRECT!)
lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);
```

### File: `src/components/home/bulk-sms/DesktopCardStack.tsx`

**Before**:

```typescript
scrollTrigger: {
  scrub: 1,           // ❌ Adds delay
  pin: true,
  anticipatePin: 1,   // ❌ Too aggressive
}
```

**After**:

```typescript
scrollTrigger: {
  scrub: true,              // ✅ Immediate sync
  pin: true,
  anticipatePin: 0,         // ✅ Lenis-friendly
  invalidateOnRefresh: true, // ✅ Proper recalc
}

// Added 100ms initialization delay
const timer = setTimeout(() => {
  // ScrollTrigger setup...
}, 100);
```

---

## Testing Checklist

- [ ] Scroll through the card stack section smoothly
- [ ] Pin in/out transitions are smooth (no jumps)
- [ ] Cards animate smoothly during scroll
- [ ] No stuttering or frame drops
- [ ] Fast scrolling doesn't cause glitches
- [ ] Scroll position stays accurate during animations
- [ ] Browser resize triggers proper recalculation

---

## Best Practices for GSAP + Lenis

1. **Always use GSAP ticker** - Never mix with manual RAF loops
2. **Use `scrub: true`** - Let Lenis handle the smoothing
3. **Set `lagSmoothing(0)`** - Prevents GSAP from interfering with Lenis timing
4. **Use `invalidateOnRefresh: true`** - Ensures proper recalculation on resize
5. **Keep `anticipatePin` low** - Values of 0-0.5 work best with smooth scrollers
6. **Add init delay** - Give Lenis time to initialize before ScrollTrigger runs

---

## References

- [Lenis + GSAP Integration Docs](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger)
- [GSAP ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
