# Md Mukidur Rahman | Robotics portfolio

Open index.html directly or run python -m http.server 8000 from this folder and visit http://localhost:8000. No dependencies or build step are required.

## Editing

- Edit the hero in index.html for the biography and contact details. The ROS-inspired UAV drawing is decorative and is not a photograph of research equipment. Replace uav.svg in the profile panel with assets/images/profile.jpg and update the alt text when a portrait is available.
- Duplicate a card inside ms-projects, bs-projects or industry-projects. Preserve section IDs for navigation. Add genuine photos with descriptive alt text inside each card using the diagram class. Keep filenames case-sensitive.
- Replace each Video placeholder element with a video like the example below once the files exist. Add a text description of the demonstration and captions for speech or audio cues. Store conference photos under assets/images/conferences and link them from the relevant paper.
- Duplicate a logo-item in the appropriate publication or experience list. Keep submitted, accepted and published statuses distinct. Check dates and statuses before merging. Institution logos live in logos/. Only add verified external profile and publication URLs.
- CV.html is a self-contained printable copy made from the supplied draft. Update it separately when the page changes. To use an official PDF, add it to assets and change both CV links and the download filename.
- The banner uses an illustrative canvas terrain in app.js and inline SVG aircraft in index.html. Edit style.css for colors and layout. app.js handles menus and saves theme preferences locally.

~~~html
<video controls playsinline preload="metadata" width="100%" aria-label="UAV obstacle avoidance">
  <source src="assets/videos/avoidance.mp4" type="video/mp4">
  <track default kind="captions" src="assets/videos/avoidance.vtt" srclang="en" label="English">
</video>
~~~

## Review and release

Preview on a phone and desktop. Test keyboard focus, Escape, all project destinations, diagrams, both themes and the CV download. Verify permission to publish each image and video. Merge only after review. For branch-based GitHub Pages hosting use main and the repository root under Settings → Pages. Keep relative URLs for local previews.

## Certificates

Each .gallery list contains links to JPG scans in assets/certificates. Duplicate a list item and update both the href and src plus the caption. The viewer follows document order across categories. Arrow keys browse and Escape closes it. Without JavaScript links open images directly. Mask identifiers before rendering scans. The rover certificate documents participation only.
