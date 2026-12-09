# OWNYOURWEB BOX
A prelaunch website and interactive demo for BOX 01 / Showcase. No checkout, fulfillment, email capture, or payment is configured. The sample coffee brand, prices, and illustrations are fictional; the Markdown referenced a WebP that was not supplied, so this build includes its own SVG art. Preview pages are public if deployed to GitHub Pages but opt out of search indexing.

## Preview locally
Open `index.html` directly, or run `python3 -m http.server 8000` and open http://localhost:8000/. Open Showcase to try the six items, color changes, and next/previous navigation. Use the landing page slider with a pointer or arrow keys.

## Change the demo
1. Open `showcase/brand-setup.js`. Set the brand name, tagline and quote.
2. Update each of the six items: name, type, price, color, image path, description, ingredients/features, and an optional HTTP(S) checkout or booking link.
3. Replace the original demo art with assets you have rights to use, then check the display on your phone and desktop.
4. For a static preview, publish the source folder on your own compatible host. Use a separate checkout and fulfillment service for commercial launch. Connect your domain through your host and registrar, and confirm HTTPS before sharing.

This is the site preview and sample implementation, not a released paid kit. The proposed launch-video recorder is not included.
