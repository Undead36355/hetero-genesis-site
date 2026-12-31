# Tianyang Studio official website

Public site: https://tianyangstudio.cn/
Current GitHub Pages address: https://undead36355.github.io/hetero-genesis-site/

The public domain is served by the existing Tencent Cloud Nginx host. GitHub stores the source and also has a separate Pages mirror. Static HTML, CSS and JavaScript; no build framework or account system. Do not change DNS to deploy this source.

## Studio site · 2026-12-31

- The home page features both games and links to the studio, communities and press contact. Home and HG2 support Chinese and English. The HG1 page retains its five languages, free demo, gameplay footage and searchable atlas.
- [Hetero-Genesis 2](https://store.steampowered.com/app/5824250/) is in development. [Hetero-Genesis](https://store.steampowered.com/app/5014650/) is released. The free demo is app 5446350.
- The domain's privacy pages are managed separately. Keep the canonical policy link, studio contact and 闽ICP备2026043421号-1. Leave the local CNAME and .zcodeignore untouched.
- Preview with `python -m http.server 8080 --bind 127.0.0.1` in the site checkout, then open http://127.0.0.1:8080/. The atlas and clips use HTTP.

## Visuals and interactions

All three pages load `assets/studio/sea.js`. A WebGL 2 layer refracts the original backdrop, adds drifting particles and responds to touches and pointer movement. A static image remains when graphics are unavailable. The renderer pauses offscreen, on a hidden tab or behind a dialog. The motion button respects the system's reduced-motion preference at startup and saves the visitor's choice. Home and HG2 use `assets/studio/portal.css` and `portal.js`.

The HG2 poster and trailer links open the [official Bilibili player](https://www.bilibili.com/video/BV1fhCUztE37). The iframe is created on demand with autoplay disabled and removed on close. The direct link remains available even if the iframe fails. No HG2 video file is hosted here.

The gold LifeSun mark in the navigation, footer and favicon is the original Tianyang Studio SVG. HG2 web images were exported from the following project materials.

- Steam capsule v2 from `MediaVault/03_steam_store_stills/steam-capsules-v2-en/`, including separate deep-sea and Cuttle Spindle layers.
- Six evolved specimens from the 2026-12-31 in-engine captures in `Logs/M-Panthalassa/renaissance/round1-full/loop/alpha/`. WebP filenames retain the original frame numbers. Labels refer to their starting species.
- Gameplay from `Recordings/HG2-Steam-20261217/02-Screenshots/` and staged engine studies from `MediaVault/02_qa_bug_and_before_after/v-vital-sea-v6/`. Captions distinguish them.
- Self-hosted Cinzel and Noto Serif SC subsets use the SIL Open Font License. The license files are in `assets/studio/`.

## HG1 media history · 2026-10-14

- V3 copper-red octopus key art, ocean background and social preview image.
- A 100-second gameplay trailer with manual playback, and eight silent loops covering species, mounting, melee, ranged fire, suction arms, mutation, later waves and boss weakpoints.
- Nine V3 screenshots with thumbnail selection, accessible image dialog and Escape close.
- English, Simplified Chinese, Traditional Chinese, Japanese and Korean, with saved language preference and optional `?lang=schinese` (or the other language keys).
- The October atlas contained 38 organs. The live demo atlas now covers 41 organs, 18 synergies, three starting species and the unlockable hermit crab.
- Collapsible demo atlas with localized search. It uses the demo allowlist and public descriptions, without dated numeric balance stats or old species artwork.
- Steam store links carry source-specific UTM parameters. Steam community, public contact email, X and privacy policy links remain available.

The gameplay clips show the PC game, not an assertion that every item in the footage is obtainable in the demo. The page states this distinction.

## Files

- `index.html`, `assets/studio/portal.css`, `assets/studio/portal.js`: studio portal and shared shell.
- `hetero-genesis.html`, `assets/site.css`, `assets/site.js`: HG1 page, five-language UI and interactions.
- `hg2.html`, `assets/hg2/`: HG2 development page with an interactive specimen collection, Bilibili trailer and a gallery of development screenshots and staged scenes.
- `assets/v3/`: selected public images, web video encodes, localized V3 copy and demo atlas. `manifest.json` records sources and sizes.
- `tools/prepare_v3_assets.py`: export approved media from the issuance workspace; does not modify or run the game project.
- `local/`: ignored browser-review screenshots and results. Not deployed or committed.
- Legacy image/catalog files remain available for recovery; the homepage no longer links the old GIFs or July/September promotional layout. The older preparation tools are historical, not the V3 export entry point.

## Media preparation

Run `python tools/prepare_v3_assets.py` in this checkout when the approved inputs change. The source is `F:/package/game-issuance-and-operation/local/store-assets/steam/refresh-20261011-v3`; the demo allowlist is read from `F:/package/Hetero-Genesis/Assets/Resources/Configs/demo_content_config.json`.

Trailer is H.264 CRF26/AAC; loops H.264 CRF25 without audio. No changes to source speed, shot order or duration. All files are below 50 MB. Clips load/play only when in view, pause outside the viewport or on a hidden tab, and respect reduced-motion preferences. The trailer never autoplays.

## Publishing

Review the changed desktop/mobile layouts, language switching and media interactions, then commit intended files and push to `origin/main`. Stage a new release on the existing Tencent Nginx host, preserving policy routes and retaining the previous release for rollback. Verify the server configuration before reload, then verify the literal public domain and its policy routes. A successful GitHub push alone does not deploy Tencent. Never copy `.git/`, local/private files or tools into the served directory.

Do not commit account credentials, identity/payment materials, raw desktop recordings, save files, logs or private publishing records. Preserve unrelated user edits.
