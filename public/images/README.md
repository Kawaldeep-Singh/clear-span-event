# Clear Span client images

These are the client's product cutouts, washroom photographs and delivery-vehicle photographs. Furniture images are shown on warm cards with `object-contain`; washroom and room photographs use `object-cover`.

Original uploads are preserved in `public/clear-span-images/images/`. The files used by the page are copied to this folder so the UI can use the simple `/images/...` paths in `data/site.ts`.

Optional event mood photographs can be added under `public/images/events/`. Set `site.eventPhotos.enabled` to `true` in `data/site.ts` when those files are present.
