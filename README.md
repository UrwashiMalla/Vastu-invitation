# Shalini Villa – Premium Digital Griha Pravesh Invitation Website

A dreamy, elegant, pastel watercolor digital invitation website for the Vastu Shanti Puja and Griha Pravesh ceremony of **Shalini Villa**.

---

## ✨ Features & Highlights

1. **Full-Screen Opening Animation**:
   - **Closed Curtains**: Soft lavender, blush pink, and sky-blue curtains with vertical pleats and gold floral embroidery.
   - **Realistic Curtain Opening**: Smooth easing from center to sides revealing the soft watercolor canvas.
   - **Ganesh Ji Appearance**: High-resolution watercolor vector illustration of Lord Ganesha with divine glowing aura and floating flower petals.
   - **Auspicious Mantra**: *॥ श्री गणेशाय नमः ॥* in Devanagari typography.
   - **Graceful Transition**: Scales down smoothly and unlocks the invitation content.
   - **Features**: Includes "Skip Intro", plays once per session, respects `prefers-reduced-motion`, and has a "Replay Intro" button in the header.

2. **Hero Section – Shalini Villa**:
   - Prominent, bold cursive/script typography in muted dusty rose and lavender.
   - Tagline: *"A New Beginning, A Lifetime of Memories"*
   - Subline: *"A place built with dreams, filled with love."*
   - Auspicious Ganesh Ji emblem and watercolor floral corners.

3. **Invitation Card Section**:
   - Heading: *"You Are Invited!"*
   - Subheading: *"Vastu Shanti Puja & Griha Pravesh"*
   - Traditional Indian card layout with dual golden borders, Kalash with coconut and mango leaves, glowing Diyas, and delicate floral corners.

4. **A New Chapter Begins**:
   - Simple, typography-focused section: *"Every home has a story. Ours begins with blessings, love and happiness."*
   - Soft gradients and floral flourishes (clean, non-spiral design).

5. **The Auspicious Day (Event Details)**:
   - Clear editable placeholders:
     - Event: Vastu Shanti Puja & Griha Pravesh
     - Date: `Date to be announced`
     - Time: `[Event Time]`
     - Venue: `[Complete Address]`
   - No countdown timer (as date is to be finalized).

6. **Find Our Home (Venue Section)**:
   - Address: `[Complete Address], [City], Maharashtra`
   - *"Get Directions"* button with editable placeholder URL.
   - One-tap *"Copy Address"* button.

7. **Your Presence Is Our Gift (No Gifts Policy)**:
   - Exact message: *"We don't want any presents. Your presence is a gift for us. Your love, blessings and good wishes are all we ask for."*

8. **Closing Section & RSVP**:
   - *"With Love & Blessings"*
   - Family signoff: *"The Shalini Villa Family"*
   - Host contact cards with direct *"RSVP via WhatsApp"* quick action.
   - Web Share API *"Share Invitation"* button (copies link if share dialog unavailable).

9. **Extreme Optimization (Net in KB)**:
   - **0 KB Audio**: Procedural Indian classical ambient drone (Tanpura Sa-Pa harmonics + meditative temple bell chimes) synthesized directly in real-time using the Web Audio API — zero heavy MP3 audio files to download!
   - **0 Heavy Photos**: 100% pure SVG vector illustrations and CSS watercolor gradients. Total gzipped bundle is ~100 KB!
   - Ultra-fast initial paint and 60 FPS animations on mobile and desktop.
   - Interactive *"Shower Flower Petals"* button with confetti canvas animation.

---

## 📝 How to Update Placeholders

All invitation details are centralized in one file:
👉 **`src/config/invitationConfig.ts`**

Simply open `src/config/invitationConfig.ts` to update:
- `date`: Change `"Date to be announced"` to your finalized date (e.g., `"Sunday, 15th December 2026"`).
- `time`: Change `"[Event Time]"` (e.g., `"10:30 AM onwards"`).
- `address`: Change `"[Complete Address]"` and `cityState`.
- `googleMapsUrl`: Paste your Google Maps share link.
- `hosts`: Update family member names and phone numbers for WhatsApp RSVPs.

---

## 🚀 Running the Project

```bash
# Install dependencies (already installed)
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```
