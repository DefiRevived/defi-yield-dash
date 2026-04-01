# DeFi Yield Dashboard - Build Prompt

## What We're Building

A professional, futuristic yield dashboard UI that connects to the DeFi Yield Intelligence API.

**Core Features:**
- Animated heat map background (canvas-based, interactive, pixelated thermal effect)
- Real-time pool data display with risk-adjusted scores
- Filters: risk preference, chain, min TVL
- Expandable pool details showing 7-factor scoring breakdown
- Stats bar: top APY, pool count, avg score, last update

## Success Criteria (Must Pass Before Handoff)

### 1. Build Verification
- [ ] `pnpm build` completes with exit code 0
- [ ] `pnpm lint` has no errors (warnings must be reviewed)
- [ ] TypeScript type check passes
- [ ] No console errors in browser dev tools

### 2. Visual Requirements
- [ ] Heat map background renders and animates smoothly (60fps target)
- [ ] Heat map responds to mouse movement (ripple effect)
- [ ] Dark futuristic theme with orange/purple accents
- [ ] Chain badges display correct colors
- [ ] Pool table rows expand/collapse on click

### 3. Functional Requirements
- [ ] Risk preference filter changes data (conservative/moderate/aggressive)
- [ ] Chain filter works (all, Ethereum, Base, Arbitrum, Optimism, Polygon)
- [ ] TVL slider filters pools correctly
- [ ] Refresh button fetches new data
- [ ] Stats bar shows accurate calculations

### 4. Deployment
- [ ] Vercel deployment succeeds on first try
- [ ] No build-time errors in Vercel dashboard
- [ ] Live URL loads without console errors

## Completion Promise

**Done =** All checkboxes above verified with screenshots or terminal output.

No "should work." No "looks good locally." Every criterion tested and checked.

---

## Build Discipline

**Before every commit:**
```bash
pnpm build && pnpm lint
```

**Before every push:**
1. Build passes locally
2. Lint passes locally  
3. Test critical paths in dev server

**If Vercel build fails:**
1. Fix locally first
2. Verify build passes
3. Then push

---

*This project follows the Ralph Wiggum Loop: build → test → verify → fix → repeat until every criterion passes.*
