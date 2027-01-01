# NSBM Campus Walk

Walk around a 3D copy of NSBM Green University in the browser. Student project, not an official NSBM website.

**Play:** https://randungayantha.github.io/nsbm-campus-walk/ (computer or phone)

On a computer you can also download this folder and open `index.html` in Chrome or Edge without internet.

Phone: left thumb walks (push far to run), right thumb looks round, two fingers on the right side zoom. `HD` switches between fast and best graphics. Add `?full` or `?lite` to the address to choose the computer or phone version by hand.

- `src/layout.js` holds the campus map, traced from `images/NSBM_Green_University_Sri_Lanka.jpg`. Change roads and building shapes here.
- `src/campus.js` holds how each building looks, the signs, and the things on the ground.
- `src/details.js` holds the close-up things from the ground photos: entrances, steps, stone walls, pond terrace, theatre, gate water wall, globe, shop.
- `src/terrain.js` holds the shape of the land (the campus stands on a hill; heights from public SRTM data and photos). Everything is laid out flat and `hill(x, z)` lifts it. Change road heights in the list `P` and building levels in `LV`.
- `src/extras.js` holds the places from the December 30 photos: C1 steps, the staircase with the Barista cafe, radio mast, unfinished tower, memorial stone, signs. Its `fromVideos` part holds what the campus videos showed: globe garden, flag, court steps, blue tents, shrine, street crossing, climbing frames.
- `src/talk.js` holds what students say and do when they notice the player (T = say hi, N = voices on/off). Add your own lines to the lists at the top. Recordings are in `voices/clips`; after a change run `node tools/list-voices.js` (it writes the line lists, `voices/new-lines.txt` with lines that still need a recording, and `src/voices.js`), then `node tools/build.js`. A line without a recording is shown as text only.
- `greens.js` holds plant pictures made from scanned leaves (`node tools/build-leaves.js <folder with ambientCG LeafSets>`).
- `src/land.js` holds the continents for the steel globe (Natural Earth, public domain).
- The loading screen and menu are in `index.html`; what the buttons do is in the menu part of `src/main.js`. `loading.jpg` is a picture taken in the game.
- `src/crowd.js` adds couples, students with laptops, study tables, groups and walkers. `src/brawl.js` holds everything that is not plain walking or standing: students who come to the player, run away, fight, fall and go home, the player's punches and health, and the rule that people are solid.
- `src/life.js` holds the benches, bins, drain covers, fallen leaves and birds.
- `src/post.js` holds the finishing passes: contact shade, glow, sharpening, film look. Key G switches between best and fast graphics.
- `tools/face.js` shapes the player's head from private photos (`me/`, and the file named in `tools/face-photo.txt`; neither is in this repository). To rebuild the player: `cd tools`, then `node build-people.js . ../people.js` (needs ffmpeg).
- `src/people.js` moves the people. The walk and run come from recordings of real people; standing and talking are made by hand in `tools/build-motion.js`, which writes `src/motion.js`.
- `wardrobe.js` holds clothes, hair and skin pictures (`node tools/build-wardrobe.js`). `surfaces.js` holds the road, wall, stone and bark photos (`node tools/build-textures.js <folder with ambientCG downloads>`).
- If the player's body changes, run `build-people.js` first, then `build-motion.js`, then `build.js`.
- Privacy: `people.js` contains the player's face picture. Anyone who gets the game files gets that picture.
- `mobile/` holds the small files for phones. After changing `assets.js`, `surfaces.js`, `wardrobe.js` or `people.js`, run `node tools/build-mobile.js` (needs ffmpeg). `src/device.js` picks computer or phone settings.
- The source photos (`images/`, `me/`) and the large MakeHuman and motion files (`tools/mh*`, `tools/mocap`) are not in this repository.
- After a change, run `node tools/build.js` (the first time, run `npm install` inside `tools/`). Do not edit `game.js` by hand.

Textures and sky: ambientCG.com (CC0). People, clothes, hair and skin: MakeHuman (CC0). Movement: the data used in this project was obtained from mocap.cs.cmu.edu, created with funding from NSF EIA-0196217. Land heights: NASA SRTM through opentopodata.org; positions checked with OpenStreetMap (© OpenStreetMap contributors). 3D engine: three.js (MIT).
