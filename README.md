# Khushnuma Enterprise website

Plain HTML, CSS and JavaScript. No React, no Node. Every page is a finished `index.html` in its own folder and works on any server as it is.

## The pages
| Address | Folder | What it is |
| --- | --- | --- |
| `/` | `index.html` | Landing page: one continuous scroll in 3D through the auditorium and home theatre, the office and the classroom, with all rooms seen from outside in between. Addresses: `/#auditorium`, `/#office`, `/#classroom`, and `/#spaces` for the view of all rooms |
| `/about/` | `about/` | About Us |
| `/services/` | `services/` | Eleven services. Each one has its own address: `/services/#interiors`, `#construction`, `#acoustics`, `#panelling`, `#ceilings`, `#flooring`, `#partitions`, `#insulation`, `#doors`, `#auditoriums`, `#turnkey` |
| `/products/` | `products/` | 24 products in four groups, with finishes and sizes to choose, a brochure for each one and the quotation list. `/products/#carpets` opens a group, `/products/#arcs` the brochure of one product |
| `/vr-visualisation/` | `vr-visualisation/` | VR: Visualise Your Space. Full screen, without header, footer and scrolling. `?room=own`, `auditorium`, `theatre`, `office` or `classroom` opens a room. The link that "Copy link" makes also holds the materials and the size of the room |
| `/projects/` | `projects/` | All projects, with a filter. `/projects/?show=Walls` opens it filtered |
| `/projects/NAME/` | `projects/NAME/` | One project |
| `/contact/` | `contact/` | Form, phone, WhatsApp, email, addresses. The products on the quotation list are filled in by themselves. `/contact/?for=ceilings` opens it with a service chosen |
| `/privacy-policy/`, `/terms/` | the same | Legal pages, NOT FINAL, see below |
| any wrong address | `404.html` | "There is no room behind this door." |

## Change a text, a photo or a project
The pages share one head, one menu and one footer. So they are written by a small script (Python 3, nothing to install) from these files:
* `content/site.json`: phone numbers, addresses, mail, the list of services, titles and descriptions for search engines.
* `content/projects.json`: all projects.
* `content/products.json`: all products with their finishes, sizes, layers and data, see "Products, brochures and the quotation list".
* `tools/pages/`: the texts and the layout of each page. `_page.html` is what all pages share.

Change one of them, then run `python3 tools/make-pages.py`. A change made directly in a finished `index.html` works too, but the script writes over it the next time.

**A new project:** copy one entry in `content/projects.json` and change it. `slug` is its address, `photos` are numbers with a description (`alt`) and a caption (`note`): photo 60 is `assets/images/projects/60.webp` (1600 px wide) and `60-s.webp` (800 px wide). The project page, the overview, the filter, "next project" and the related projects follow by themselves.

**What is still missing** is marked on the pages with a dashed line and the words "To be supplied": place, client, year and scope of the projects, and the legal texts. Fill in `location`, `client`, `year` and `scope` in `content/projects.json` and the marks disappear. To hide all marks before that, set `"showMissing": false` in `content/site.json`.

**Privacy Policy and Terms & Conditions** hold only facts about this website. The legal clauses have to come from you or your lawyer: put them into `tools/pages/privacy.html` and `tools/pages/terms.html`, take out the note "Not final", and change `false` to `true` at the end of their two lines under `pages` in `content/site.json`, so that search engines may list them.

**The 3D models of the new pages** are in `assets/models/bench/`: one file for the shape, one or two pictures for its light. `js/bench/engine.js` draws them, `js/bench.js` moves them with the scroll bar, the slider and the mouse. One WebGL picture serves all models of a page, a model is loaded only when it is about to be seen, and `assets/images/bench/` holds a picture of each one for browsers without 3D. In `tools/pages/` a model is placed with one line, for example `[[bench model=door from="Closed" to="Layers"]]`. The scripts that built and lit them in Blender are in the project folder, not here.

## Products, brochures and the quotation list
Everything about a product stands in one entry of `content/products.json`: `name`, `line`, `text`, `finishes` (with a colour), `options` (the thicknesses, pile heights and patterns one can choose), `specs` (the table in the brochure) and `layers` (what it is made of, with the thickness of each layer). The Products page, the brochure, the PDF and the VR page all read it.

**The data are samples.** Sizes, thicknesses and build ups are usual values for such products and not yet yours. The brochures say so. When the real data are in, set `"sampleSpecs": false` at the top of `content/products.json`, and the note disappears.

* After a change of texts or data run `python3 tools/make-pages.py`. The brochures for download are finished PDF files in `assets/brochures/`; `tools/brochures.mjs` writes them again (needs Node and Chrome on your computer, only for this step, or ask Claude to do it).
* The pictures are in `assets/images/products/`, as `PICTURE-FINISH.webp`. Carpets and materials were modelled and rendered for this website.
* The quotation list (`js/quote.js`) stays in the browser of the visitor until the enquiry is sent. The header shows how many products are on it. "Submit Quote" leads to Contact, and the products travel with the enquiry in the field `products`, by WhatsApp and by email too.

## VR: Visualise Your Space
Five rooms. Four are the rooms of the landing page, with the same light. The fifth, "Your Room", takes the length, width and height of the visitor's own room, in metres or feet, and says how much floor and wall that is.
| What | Where |
| --- | --- |
| Rooms, places to stand, the three ready looks, which products can be chosen for which surface | `ROOMS` in `js/vr.js`; for the visitor's own room in `js/vr-own.js`, where `LIMIT` holds the smallest and largest size |
| How each material looks in 3D | `js/vr-finish.js` |
| Buttons, comparison, link, quotation list | `js/vr-panel.js`, `css/vr.css`, `tools/pages/vr.html` |
| Pieces and light of the rooms | `assets/models/vr/`, `assets/light/vr/`, `assets/light/own*` |

A new finish in `content/products.json` appears in VR by itself. A new product needs one line in `js/vr-finish.js` that says how it is drawn.

It runs on the screen of a computer or phone, not in VR glasses.

## Look at it
Double click `index.html` (Chrome, Edge, Safari or Firefox). For the real speed, put the folder on a web server or any static host.

## Put it online
There is a second folder for the server, `ecotone-upload`. It is this website without the parts a server does not need (the double click copies, the tools, the sources of the pages and these notes), 62 MB instead of 80. A visitor loads only a small part of it: about 2 to 3 MB for the landing page or the products, and 1 to 3 MB for the first room in VR.

**Netlify:** open your project, go to **Deploys**, and drop the unpacked `ecotone-upload` folder on the field at the bottom of that page. This updates the site at the same address.

**cPanel, Hostinger, GoDaddy and similar (Apache or LiteSpeed):** upload `ecotone-upload.zip` with the File Manager, extract it, and move everything that is inside the folder into `public_html`. Turn on "Show hidden files" first, so that `.htaccess` moves along.

* `_headers` (Netlify, Cloudflare Pages) and `.htaccess` (Apache, LiteSpeed) hold the settings for compression, file types and how long browsers keep a file. Nothing has to be set by hand. On nginx or another server, set the same rules there: compress html, css, js and json, and send `Cache-Control: public, max-age=31536000, immutable` for `assets/models`, `assets/light`, `assets/textures` and `assets/*.json`.
* Use https (Netlify does this by itself): only there browsers load many files at the same time.
* The email address, the social links and Career still belong to Ecotone Acoustics. New ones go into `content/site.json` (`mail`, `instagram`, `facebook`, `linkedin`, `career`), then run `python3 tools/make-pages.py`.
* The page for wrong addresses, `404.html`, expects the website in the main folder of a domain.
* Upload the whole folder each time, not single files: the page, the scripts and the 3D files belong together.

## Where things are
| What | Where |
| --- | --- |
| Texts, links, photos, addresses | `content/` and `tools/pages/`, see above. The landing page is `tools/pages/home.html` |
| Colors, type, spacing, motion curve | `css/style.css`, first lines (`:root`). `design-system.html` shows all of it on one page |
| Layout of the new pages | `css/pages.css`, one block for each page |
| Bar, menu, change from page to page | `js/header.js`, `@view-transition` in `css/style.css` |
| Scrolling, links inside a page, filter, turnkey steps on the new pages | `js/inner.js` |
| Enquiry form | `js/form.js` |
| Movement of the sections after the film | `js/motion.js` |
| Materials slider and carpets on the landing page | `js/showroom.js`, pictures in `assets/images/materials/` and `assets/images/carpets/` |
| Pictures of the services | `assets/images/services/`, the large ones in `assets/images/services/large/` |
| Logo | `assets/images/logo.svg` for dark, `logo-ink.svg` for light grounds, `icon.png` and `favicon.svg` for browsers |
| Project photos | `assets/images/projects/`. `assets/images/work/` holds the originals from the current website, no page uses them |
| Order and timing of the film (lights, walls, seats, ceiling, sound) | `js/reels/`: `auditorium.js` (from the drawing to the home theatre), `office.js`, `classroom.js` |
| The zoom out of a room and into the next one: how much scrolling it takes, how long the view of all rooms stands still | `js/zoom.js` (`WAY`, `STILL`), the same for all rooms. The path of the camera is `fly()` in `js/model.js` |
| Places the menu and the list of chapters jump to | `ECO.marks` and `ECO.chapters` in `js/film.js` |
| The model of all rooms: where each part stands, its scale, how it opens, its camera | `js/model.js` (`PIECES`, and `WIDE` and `TALL` for the camera) |
| The names beside the model, their lines, what happens below the pointer | `js/gates.js`, looks under `.gates` in `css/style.css` |
| Links into a room and out of it, the address and the back button | `js/page.js` |
| When the texts come and go | `js/texts.js` |
| Camera places | `js/camera.js` (`HALL`, `OFFICE`, `CLASS` for computers, the same names with `TALL_` for upright phones) |
| The stories of the components: where the camera stands, how long each picture stays, where the thin line ends, which part is lit | `js/stories.js` (its first lines explain every value) |
| The words of these stories | `tools/pages/home.html`, the lists with `data-beat`: one legend for each material, with a title, a text and the list of its layers |
| What happens when a legend is opened: how close the camera goes, which layers come apart, where the numbers stand | `inside` in `js/stories.js`, the opening itself in `js/legend.js`. The sound that a wall panel takes in is drawn by `js/soak.js` |
| The two buttons after each room (Explore VR Visualisation, Contact Us) | `tools/pages/home.html`, the lines with `class="actions pair"` |
| The lights that come on one after the other in the passage and in the home theatre | `uRun` in `js/materials.js`, timing in `js/reels/auditorium.js` |
| How the annotation is drawn: thin line, end point, small numbers | `js/annotation.js`, colors and sizes under `.beat` and `.told` in `css/style.css` |
| What opens during a story: wall panel, ceiling of the home theatre, oak slats of the office | `bay`, `lid`, `slits` in `js/reels/auditorium.js` and `js/reels/office.js`. The layers behind them are in `SLABS` and `CUTS` in `js/rooms.js`, and `Bay_2` in `js/construction.js` |
| The sound: wavefronts that leave the real loudspeakers, are sent back, broken up or taken in | `js/acoustics.js` for the method and the hall (`HALL`: loudspeakers, how wide they cover, walls), `THEATRE` in `js/rooms.js` for the home theatre. The line of light where a front meets seats, walls and ceiling is `sound()` in `js/materials.js`. Sound is drawn in the auditorium and in the home theatre only, and is gone before a door opens |
| Passage, home theatre, the ways between the rooms, office and classroom: size, doors, movable wall, wall panel with its layers | `js/rooms.js`, models `passage`, `theatre`, `ways`, `office`, `classroom` in `assets/models/`, light with the same names in `assets/light/` |
| Loudspeakers in the hall | `assets/models/audio.glb.gz` |
| The cursor: a dot and two rings that move like sound around its source. Sizes and pace in `LOOK`, first lines; colors under "the cursor" in `css/style.css`. To go back to the normal cursor, remove this one line from `tools/pages/_page.html` | `js/cursor.js` |
| Colors and surfaces of everything in 3D | `ECO.surfaces` in `js/materials.js` |
| The bare concrete hall before treatment | `js/shell.js`, `assets/models/shell.glb.gz` |
| Look of the blueprint in the opening | `js/blueprint-settings.js`, see below |
| Wood finishes under "Try another wood" | `finish` in `js/stage.js` |
| Scrolling and loading screen of the landing page | `js/page.js` |
| 3D parts from Blender, one file for each group | `assets/models/` |
| Light baked in Blender | `assets/light/` |
| Pictures for visitors without 3D or with reduced motion | `assets/images/stills/` |

## The heading font
The design asks for Neue Haas Grotesk. It is a licensed font, so the site ships with TeX Gyre Heros, a free relative of Helvetica, and is ready for the real one:
1. Add Neue Haas Grotesk Display to a web project on fonts.adobe.com (it is part of a Creative Cloud plan).
2. Paste the line Adobe gives you (`<link rel="stylesheet" href="https://use.typekit.net/...css">`) into the `<head>` of `tools/pages/_page.html` and run `python3 tools/make-pages.py`.
Nothing else changes: `--head` in `css/style.css` already asks for it first.

`--unit` in `css/style.css` sets how much scrolling one step of the film takes. A larger number makes the film slower.

## The film
The landing page is one scroll, and the scroll bar moves everything, forwards and backwards:
1. `opening`: the drawing of the hall becomes the hall. Its speakers, ceiling, walls and seats are told, the same hall is shown without treatment, and the door beside the stage leads through the passage into the home theatre.
2. The camera rises to the isometric view of all rooms, stands still for a moment and goes down into the office.
3. `office`: a bare room gets its ceiling, then the glass partition, the wall panels and the insulation behind the oak slats are told, and at the end the movable wall divides the room.
4. Out to all rooms again, and down into the classroom.
5. `classroom`: a bare room gets its round panels, then its walls, floor and front wall are told, and at the end one sits in the last row.
6. Out to all rooms for the last time, and the page goes on with services, materials, projects and the company.

Each of the three rooms is one reel: a GSAP timeline moved by the scroll bar. A reel ends in the middle of the moment in which the model stands still, and the next one begins there with the same picture, so nobody sees where one ends. One 3D picture lies still behind the page and is shared by all of them.

There is no cut and no loading between the model and a room, because the model is not a second model. Its parts are the real rooms, drawn from far away with a long lens. Their walls are drawn from the inside only, so the near ones are open and the camera goes through the open corner. All ways in and out follow one curve: the picture grows by the same factor with every step, and height and direction of the camera change by the same angle.

The names beside the model are links. So one can also go straight into a room, and leave it with "All spaces", the Escape key or the back button of the browser.

These numbers belong to the model: `table`, `names`, `lit0` to `lit2`, `roof1` to `roof3`, `up0` to `up3`, `dive` and `into`. They are explained in the first lines of `js/model.js`. The numbers `passage`, `theatre`, `office`, `classroom` switch a room on, `passLamps`, `theatreLamps` and so on are its lamps, `doors` opens the way from the hall into the passage, `layers` takes the wall panel of the home theatre apart, `divide` closes the movable wall, `place` says where the sound is (0 the hall, 1 the home theatre). The floor of the passage shows a real mirror picture: the passage is drawn a second time, upside down, and softened evenly (`mirror` in `js/rooms.js`).

The walk has two clocks. Each room has a walk time of its own. At some places the walk stops and a component is told, first where it is, then from close by, then how it is made. `ECO.film(t, room)` in `js/stories.js` turns walk time into film time. So a story can be made longer, shorter, or be taken out, and everything after it moves along by itself.

A new 3D file has to be named in three places: `SCRIPTS` in `js/worker.js`, `start()` in `js/page.js` and `tools/make-offline.py` packs its data.

A new room is a file in `js/reels/`, its texts in `js/texts.js`, a `<div class="reel">` in `tools/pages/home.html`, a camera path in `js/camera.js` and a part of the model in `js/model.js`. The comparison with the untreated hall draws the same hall twice; `B` in the reel holds what is different in the finished half.
These numbers move the sound: `sound` (how visible), `reach` (how many meters the first front has come), `calm` (0 the bare room, 1 the finished one), `echoes` (how much of what comes back is shown), `paths` (a few straight ways as thin lines) and `g1`, `g2`, `g3` (the groups of loudspeakers). The waves follow the real loudspeakers and walls and the principles of room acoustics. They are an illustration, not a measurement or a calculated simulation.
The 3D is drawn in a background thread (`js/worker.js`), so the page stays smooth. Browsers that cannot do this draw it in the page.
Add `?still` to the address to see the version without 3D.

## The blueprint in the opening
The lines are traced from the Blender hall (`assets/blueprint.json`) and drawn by `js/blueprint.js`, a layer of its own that hands over to the film while the visitor starts to scroll.

To change the look, open the page and press the small slider button at the bottom right of the opening. Every control changes the drawing at once. Drag the panel by its top edge, double click a slider to put it back.
* What you set is remembered in your own browser only. Visitors keep seeing the default.
* To make it the default for all visitors: press "Save for everyone" and put the downloaded `blueprint-settings.js` in the `js` folder, in place of the old one.
* To hide the button from visitors: set `button: false` in `js/blueprint-settings.js`. You still get it by adding `?tune` to the address.

## The enquiry form, with documents
Visitors can add up to 5 files, 7 MB in all (Netlify takes 8 MB per enquiry). Photos over 1.2 MB are made smaller in the browser before they are sent.

**To receive enquiries on Netlify, once:**
1. Open the project on app.netlify.com, choose "Forms" and press "Enable form detection".
2. Upload the folder `ecotone-upload` again. Netlify looks for forms only while it takes in a new version.
3. In the project, open Configuration, Notifications, "Form submission notifications", and add an email notification with the address that should hear about every enquiry.
4. Send yourself an enquiry with a file. It appears under "Forms", with the file as a link.

Until this is done, and on any other host, the button says "Send by WhatsApp" and the form works as before: it opens WhatsApp or the mail program with the message, and says which documents to add there. No enquiry can get lost in between, because the form finds out by itself whether Netlify is listening (`direct` in `js/form.js`).
The file types and the limits stand in `js/form.js` (`MOST`, `ROOM`, `KINDS`). More than 5 files also need more `document-6` fields in `tools/pages/contact.html`.

## WhatsApp
The number is `whatsapp` in `content/site.json`, with country code and without plus or spaces. It is used in the header of every page, in the menu, in the footer, on Contact and by the form. After a change run `python3 tools/make-pages.py`.

## Pictures of the projects
All pictures of the 12 projects and of About are sample images made for this website. None comes from the old website. The logos of clients and the certificate marks are the real ones.
To put in a real photograph: save it three times in `assets/images/projects/` as `NAME.webp` (up to 1920 px wide), `NAME-m.webp` (1280 px) and `NAME-s.webp` (760 px), write its size into "photos" in `content/site.json`, use NAME in `content/projects.json`, and adapt the text there. Then run `python3 tools/make-pages.py`.
When all samples are gone, set `"sampleImages": false` in `content/site.json`. The lines that call them sample images then disappear.

## After changing 3D files, light or textures
Run `python3 tools/make-offline.py` once. It packs new models (`NAME.glb` becomes `NAME.glb.gz`, half the size; the page opens them itself), writes a new version into every page, so that visitors who kept the old files get the new ones, and renews the double click copies.
Changes in texts, `css` and `js` need nothing: browsers check these files at every visit.

## Phones and tablets
* Upright screens (narrower than 37:40) have their own camera places (`TALL_`), words at the foot and the chapter line at the bottom edge. Sideways phones (less than 500 px high) have a block of their own at the end of `css/style.css`, with the chapter in the bar at the top.
* On low upright screens the picture slides up a little, so that the marked parts stand above the words: `lift` in `js/camera.js`.
* When a phone is turned, the visitor stays at the same place: `settle` in `js/page.js`.
* Touch screens draw at most 60 pictures a second. If a device stays slow, the picture gets a little less sharp in up to four small steps: `watch` in `js/stage.js`.

## Libraries (in `vendor/`)
Three.js, GSAP with ScrollTrigger and SplitText, Lenis. Fonts: Inter (Open Font License) and TeX Gyre Heros (GUST Font License, `assets/fonts/heading-license.txt`).
