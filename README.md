# Md Mukidur Rahman | Robotics portfolio

Open index.html directly or run python -m http.server 8000 from this folder and visit http://localhost:8000. No dependencies or build step are required.

## Editing

- Edit the hero in index.html for the biography and contact details. The ROS-inspired UAV drawing is decorative and is not a photograph of research equipment. Replace uav.svg in the profile panel with assets/images/profile.jpg and update the alt text when a portrait is available.
- Duplicate a card inside ms-projects, bs-projects or industry-projects. Preserve section IDs for navigation. Add genuine photos with descriptive alt text inside each card using the diagram class. Keep filenames case-sensitive.
- Replace each Video placeholder element with a video like the example below once the files exist. Add a text description of the demonstration and captions for speech or audio cues. Store conference photos under assets/images/conferences and link them from the relevant paper.
- Duplicate a logo-item in the appropriate publication or experience list. Keep submitted, accepted and published statuses distinct. Check dates and statuses before merging. Institution logos live in logos/. Only add verified external profile and publication URLs.
- CV.html is a self-contained printable copy made from the supplied draft. Update it separately when the page changes. To use an official PDF, add it to assets and change both CV links and the download filename.
- The banner uses an illustrative canvas terrain in app.js and animated SVG aircraft and ground vehicle in index.html. Edit style.css for colors and layout. app.js handles menus and saves theme preferences locally.

~~~html
<video controls playsinline preload="metadata" width="100%" aria-label="UAV obstacle avoidance">
  <source src="assets/videos/avoidance.mp4" type="video/mp4">
  <track default kind="captions" src="assets/videos/avoidance.vtt" srclang="en" label="English">
</video>
~~~

## Review and release

Preview on a phone and desktop. Test keyboard focus, Escape, all project destinations, diagrams, both themes and the CV download. Verify permission to publish each image and video. Merge only after review. For branch-based GitHub Pages hosting use main and the repository root under Settings → Pages. Keep relative URLs for local previews.

## Achievement galleries

Each .cert link in index.html opens a separate gallery. The href points to its first image. For additional photos, put the files under assets/images/ and edit extraPhotos in app.js. Use the certificate filename as the key and add one {src, alt} entry per image, separated by commas. See the commented example. Arrows appear automatically when a gallery has multiple images. Escape closes it. Without JavaScript the first image opens directly.

Mask identifiers before upload. The rover certificate confirms participation only.

## Page map

About lives in index.html. Each module has its own file, named after the menu destination. projects.html contains Graduate, Industrial and Undergraduate Projects in that order. The previous category pages redirect to their sections. publications.html combines research focus, publications and research experience. focus.html redirects to it. experience.html lists professional roles. Edit the corresponding page directly. The static header is repeated in each page for navigation without a server. Keep the current page marker when adjusting links. The old section bookmarks are handled by app.js. Shared styling and interactions live in style.css and app.js.

## Typography

Space Grotesk and JetBrains Mono use local Latin variable WOFF2 files from Fontsource 5.3.1. Keep the licenses in fonts/. Change --sans and --mono in style.css to adjust the pairing.
