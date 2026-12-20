# Changelog

## 0.5.13 — 2026-12-20
- **Dashes in handwriting cleanup.** A dash (or em dash, or "=") written on its own is made level and placed at mid-letter height on the line you're writing, instead of being dropped onto the ruled line like an underscore. It no longer throws off where the next word sits. Inside a word (like "4-20") a dash no longer drags the word's baseline.

## 0.5.12 — 2026-12-20
- **Swipe to turn pages.** Swipe one finger left or right along the bottom edge of the page view (about the bottom 80 px) to go to the next or previous page in the notebook, in library order. A quick flick works too. The new page slides in, and a note shows "3 / 7 · page name". At the first or last page it says so. The Pencil still draws normally there, and two fingers still pinch and pan.

## 0.5.11 — 2026-12-20
- **Default page name per notebook.** Notebook menu → **Default page name**. New pages in that notebook are named from it unless you type a name. Tokens: `{date}` (today), `{n}` (page number in the notebook), `{section}`, `{notebook}`. For example, "Sermon notes {date}" gives "Sermon notes 2026-12-20". The New page sheet shows the name it will use. Existing databases are upgraded automatically.

## 0.5.10 — 2026-12-20
- **Clean highlighting.** A highlight drawn along a line becomes an even, straight band when you lift the pencil. On ruled pages it is centered on the line of text, so it doesn't spill into the lines above and below. Circles, scribbles and curves stay as drawn. Undo, or "show original", brings back what you drew.
- **No dark spots.** Highlighters are painted solid on their own layer and laid on see-through in one go, so wobbles, overlaps and two highlights crossing never stack up darker. The highlight you're drawing looks the same as it will when it lands.

## 0.5.9 — 2026-12-13
- **Readable mode messages.** The messages over the page (Snap on/off, Dimension, Dimensional/Freestyle, Undo, shape names) stay up long enough to read: about 1.2 s for a word, up to 4 s for a sentence, instead of 0.7 s. A new message replaces the last one instead of stacking.

## 0.5.8 — 2026-12-13
- **Room for the iPad window buttons.** In iPadOS 26, a home-screen web app running in a window or Split View gets close / minimize / full-screen buttons drawn over its top-left corner, and Safari doesn't tell web pages about them. EngBook now spots that case and moves the menu button and logo to the right of them. In full screen nothing changes. If the detection is wrong, set it yourself in Settings → Pencil and touch → "Room for iPad window buttons" (Auto / Always / Never).

## 0.5.7 — 2026-12-07
- **Batched sync.** Strokes are saved on the device the moment you lift the pencil, then sent to the server in batches: after 4 quiet seconds, at least every 20 s while you keep drawing, and right away when you leave a page, switch apps or lock the iPad. New pages, renames and moves still go almost at once.
- **Calmer status.** The top bar shows **Saved** (gray) while changes wait to send and **Synced** (green) once they're on the server. **Offline** or **Can't reach server** only appears after the server has been unreachable for a full minute. It keeps retrying every 5 s and catches up on its own.

## 0.5.6 — 2026-12-07
- **Pencil is for sketching.** Pencil strokes get light smoothing only and are never cleaned up as handwriting: no slant fix, resizing or snapping to the ruled lines. Pens (fineliner, technical, redline) still clean up writing. Switch it off in Settings → Handwriting cleanup → "Pencil is for sketching".

## 0.5.5 — 2026-12-07
- **Sketches are left alone.** Cleanup now tells writing from sketching. Writing is letter-sized: small strokes in a group no taller than about a line and a half. Long lines, boxes, big curves and shading count as a sketch: they get only the light smoothing, with no slant fix, resizing or snapping to the ruled lines. Labels next to a sketch are still cleaned.
- **Dark pages get a dark frame.** A dark or blueprint page switches the app around it to dark (with a muted desk color), even when the iPad is in light mode. Leaving the page restores your theme.

## 0.5.4 — 2026-12-07
- **Fixed: picking a page kind, size or orientation on iPad.** Button groups were wrapped in a label, and Safari re-tapped the first button in the group, so choices snapped back (New page sheet, Page style, Settings, Getting started).
- **Menus:** an old menu can no longer close a new one, and a resting hand is judged the same way as on the drawing canvas (contact wider than 90 px). The Page style panel closes only from its X.

## 0.5.3 — 2026-12-07
- **Palm-proof pop-ups.** Resting your hand on the screen no longer closes pop-ups. Tapping outside a pop-up only closes it on a quick, small tap (finger, Pencil or mouse); a resting palm is ignored. The same goes for tool menus.
- **Typing boxes stay open.** The dimension box, the New page sheet and name prompts close only from their own buttons. The dimension box has a Cancel button.

## 0.5.2 — 2026-12-02
- **Handwriting follows the line.** A word written to the right of the last one sits on the same baseline, so a sentence no longer drifts downhill in steps. On ruled and grid pages the whole line stays on the row you started on. Going back to the left starts a new line.
- **Steadier strokes.** Corners are now judged over a few pixels of ink, so a shaky hand is smoothed out while real corners (E, T, 4) stay sharp.
- **Fixed:** a word could be skipped by cleanup if you started the next word before it finished. A slow, careful letter no longer splits a word in two.

## 0.5.1 — 2026-12-02
- **New page sheet.** The big button at the bottom of the library is now **+ New page**. It opens a pop-up with previews of each kind of page (notebook default, blank, lined, engineering graph, graph 5 mm, dot, isometric, calc pad, drawing sheet, blueprint sheet, polar, semi-log, endless canvas). It also sets Letter/Tabloid, portrait/landscape, where the page goes, and an optional name. It remembers your last kind of page and defaults to the notebook you are in.
- **New notebook** moved to the **+** next to the NOTEBOOKS heading, and is also at the bottom of the "Where" list. After you create a notebook, the New page sheet opens for its first page.
- The "New page" rows inside empty notebooks and sections open the same sheet.

## 0.5.0 — 2026-11-24

### Changed — handwriting training rebuilt as a guided, adaptive session
- **Training** (first tab): write short sentences, labels and engineering problems (e.g. `P = V × I = 120 V × 2.5 A = 300 W`, `DRILL Ø6.5 THRU, 4 PLCS`) on one ruled strip instead of box-by-box characters.
- EngBook finds every letter in your line, saves them as samples, and shows **You wrote** vs **After cleanup** side by side.
- Each line is measured — **slant, height variation, baseline drift, spacing variation** — with one or two targeted tips.
- **Adaptive:** the next line is chosen to cover the characters EngBook has the fewest or least consistent samples of. A **Profile trained** meter shows progress (≈ 8–12 lines for a full profile).
- Your profile (slant, steadiness) feeds the handwriting cleanup. **My writing** shows it, plus every character and your recent lines; **Practice** drills your weakest characters; **Single characters** is still there for filling gaps.

## 0.4.2 — 2026-11-24

### Fixed
- Pop-up windows (like "Delete all handwriting samples?") opened behind the handwriting training screen. Dialogs, menus and messages now always appear on top.

## 0.4.1 — 2026-11-24

### Fixed
- Pinch-to-zoom stopped working after using the Pencil (iPad fingertips were mistaken for palms). Only real palm-sized contacts are ignored now.
- The tool strip can be dragged with the Apple Pencil (and from any empty part of the strip, not just the grip).
- Dimensional mode no longer turns letters into shapes: only strokes bigger than a letter on screen are snapped.

### Changed
- Fit page to screen uses the whole width; the tool strip floats over the page.
- The collapsed tool strip is see-through.

## 0.4.0 — 2026-11-23

### Added
- **Getting started checklist** on Home for first-time setup (Home Screen install, Face ID passkey, your name, lettering and paper, handwriting training, Pencil moves, first scaled drawing, printer scale, backups). Steps tick themselves off; reopen it from Settings → Data.
- **Uppercase engineering lettering** (default) or everyday handwriting, in Settings.
- **Much stronger handwriting cleanup:** crisp straight strokes for uppercase letters, upright letters, even letter heights on one baseline, level words.
- **Align writing to rows and grid lines** (on by default; switch in Settings).
- **Snap while drawing:** in Dimensional mode the clean shape and its size show live as you draw.
- **Type a real size into a dimension:** tap a dimension with the ↔ tool, type 3", 76.2 mm or 3'-6", and resize the shape (its other dimensions follow) or just change the label.
- **Pens with character:** grainy graphite pencil that shades wider when the Pencil is tilted, bold felt-tip marker, crisp technical pen, flat chisel highlighter.
- **Drag the tool strip anywhere** by its grip; double-tap the grip to put it back.
- **Smarter, smaller handwriting training:** compact boxes, uppercase-first order, a "Words & labels" set (48 VDC, Ø6.5 THRU, SEE DWG A-101 …), and a writing profile (slant, steadiness) that tunes cleanup.

### Changed
- Settings moved from the top bar to the bottom of the left menu.
- Choosing the lasso (or eraser / dimension) no longer leaves a pen highlighted.

## 0.3.2 — 2026-11-23

### Changed
- New boot screen: a quick engineering sketch of the EngBook logo and wordmark (outline, ruled lines, signal trace, then the name drawn and filled, with a dimension line and version). Larger, higher contrast, and shown long enough to see (about 1.9 s). Still pure SVG/CSS.
- Compose file uses `pull_policy: always` so Stop / Start in TrueNAS updates the app.

## 0.3.1 — 2026-11-23

### Added
- **Settings → Data → Reload app**: fetches the newest app files from your server and restarts EngBook (notes and offline changes are kept). The update banner's Reload now button does the same.

## 0.3.0 — 2026-11-23

### Added
- **Drawing modes:** Freestyle (ink stays as drawn) or Dimensional (every stroke snaps into a clean shape when you lift the pencil, with grid/angle/endpoint snapping; small strokes like letters stay as written). Button on the tool strip and in Settings.
- **Lasso:** select ink, shapes, dimensions and images; drag to move; recolor, duplicate or delete from the selection bar.
- **Partial eraser:** erase only where you rub (tap the eraser's ALL/PART button to switch).
- **Images:** Insert image… from the page menu (photos are resized to keep pages light). Works offline; uploads when back online.
- **PDF import:** Import PDF as pages… from the page, notebook or section menu, or from Home. Each PDF page becomes a page you can write on.
- **Handwriting training:** guided sessions (lowercase, uppercase, digits, engineering symbols), My letters sheet with a consistency score per character, and Practice drills that trace over your own best version and score you. Samples are stored on your server.
- **Update notice** when the server runs a newer version than the open app.
- **Bundled IBM Plex fonts** so every device and printout looks the same.
- **SCALE** box in the title block, filled from the page's drawing scale.

### Changed
- Solid status bar on iPad/iPhone home-screen app (no translucent blur over the top of the app).
- Canvas lines up exactly with screen pixels for sharper ink and grids.
- The tool strip never covers the page: fitted pages leave room for it, and it can be collapsed to just the active tools.

## 0.2.1 — 2026-11-23

### Added
- Loading screen: a bracket drafts itself on a blueprint grid (outline traced by a pencil, then holes, centerlines, dimensions and a title block). Pure SVG and CSS inside the page, so there's no extra download or script, and it respects Reduce Motion.
- Version number next to the EngBook logo in the top bar (also shown on phones) and on the loading screen.

## 0.2.0 — 2026-11-23

### Added
- **Shape snap:** draw a shape and hold the pencil still for half a second. Lines, arcs, polylines, triangles, rectangles (square or rotated), polygons, circles and ellipses become clean shapes. The original stroke is kept.
- After a line snaps, keep moving the pencil to steer its end; a live label shows length and angle.
- **Snapping:** to grid points (graph, dot, isometric, calc pad, lined rows), to 15° angle steps, and to ends, corners, midpoints and centers of other shapes. Snap button on the tool strip; options in Settings.
- **Dimensions:** dimension tool on the tool strip. Tap a line (length), rectangle (width and height), polygon edge, circle (diameter), arc (radius) or ellipse, or drag between any two points. Arrowheads, extension lines and values in inches, millimeters or feet-inches.
- **Drawing scale** per page (1:1 to 1:100, 2:1, 4:1, and 1", 1/2", 1/4", 1/8" = 1'-0"). Dimensions update when the scale or units change.
- **Page numbers:** "3 / 12" at the bottom of each page (can be turned off), SHEET filled in automatically on title blocks, PAGE on calc pads, and page numbers in the library.
- Dimensions are included in PDF, PNG and SVG exports.

### Fixed
- The grid no longer shows through the title block or calc pad header.
- Calc pad header now fits the page width.
- Ink stays on the paper: strokes can't start off the page and are clipped at its edge.
- Pinch-to-zoom on a phone works while drawing with a finger.
- The tool strip no longer shows on the Home screen.
- "null" text no longer appears in the page style settings.

## 0.1.1 — 2026-11-23

### Added
- Phone navigation: a move / draw switch on the tool strip. In move mode one finger scrolls the page; in draw mode one finger draws and two fingers move and zoom. Picking a pen or the eraser switches to draw mode.
- Momentum scrolling after a one-finger swipe.
- Double-tap to zoom in at that spot, double-tap again to fit the page.

### Changed
- Pages scroll like a normal scroll view: edges stop at the screen edge and a page smaller than the screen stays centered, so it can't get lost off-screen.
- Pages fit the full width on phones; the coordinate readout is hidden on small screens.
- Default host port in the compose file is now 8091.

## 0.1.0 — 2026-11-23

First release: the core notebook.

### Added
- Docker image (Node 22, no npm packages) with all data in a named volume.
- Sign-in: passkeys (Face ID), or password + authenticator code; 8 recovery codes; one-time setup code on first run; lockout after failed attempts; sign-in log; sign out everywhere.
- Notebooks, sections, one level of sub-sections and pages; notebook groups (stacks), cover colors, archive, pinned pages, search by name, move pages.
- Ink engine: fine-liner, technical pen, pencil, red-line pen and highlighter presets; pressure-shaped strokes; 0.25–1.0 mm line weights.
- Apple Pencil draws, fingers pan and zoom; palm rejection; two-finger tap undo, three-finger tap redo; long-press tool wheel; thumb strip with quick eraser; keyboard and mouse controls for laptops.
- Colors: engineering palette, custom and recent colors, show/hide ink by color, per-notebook color legend, ink adapts on dark and blueprint pages.
- Page styles at true scale: blank, lined, engineering graph (4/5/10 per inch, 5 mm), isometric grid and dots, dot grid, polar, semi-log, calc pad; border and title block; Letter, Tabloid and endless canvas; portrait/landscape; paper, blueprint and dark tones.
- Handwriting cleanup: smoothing and baseline straightening, with the original strokes kept and a compare view.
- Auto-save on every stroke, offline outbox, live sync between devices.
- Export: print / Save as PDF at true size (page or whole notebook), PNG, SVG, ink-only SVG, full JSON export; print test ruler.
- Installable on the iPad home screen; works offline.
- Modern engineering theme: dark graphite frame, light mode, IBM Plex fonts when installed.
