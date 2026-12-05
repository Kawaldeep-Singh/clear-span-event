# Clear Span Events

A responsive single-page event rentals website built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and lucide-react.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Before launch, update contact details and editable copy in `data/site.ts`, replace the placeholder phone, email and address, set the WhatsApp URL, and connect the enquiry form to an email or CRM service. The page uses the client's original image assets from `public/images/` and the logo in `public/logo.png`.

## Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  AssetImage.tsx
  CTA.tsx
  Contact.tsx
  Events.tsx
  FeaturedSpaces.tsx
  Footer.tsx
  FurnitureCollection.tsx
  Hero.tsx
  HowItWorks.tsx
  Marquee.tsx
  Navbar.tsx
  Reveal.tsx
  RibbonShapes.tsx
  ScrollProgress.tsx
  Services.tsx
  WashroomShowcase.tsx
  WhatsAppButton.tsx
  WhyUs.tsx
data/
  site.ts
public/
  logo.png
  images/
    README.md
tailwind.config.ts
```
