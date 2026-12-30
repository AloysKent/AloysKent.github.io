# Aloys Kent portfolio

Live at https://aloyskent-ui.netlify.app

A portfolio site built like a video game main menu. Plain HTML, CSS and JavaScript, with no build step.

## Run it

```
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files

| File | What it holds |
| --- | --- |
| `content.js` | All project text, links and videos. Start here to edit the site. |
| `cv.js`, `cv.css` | The CV text and its layout |
| `cv-file.js` | The PDF behind the Download CV button. Run `python3 tools/make_cv.py` after editing `cv.js`. |
| `app.js` | Pages, navigation, mascot, wordmark, theme and dev view |
| `fx.js` | Cursor ball, lightning, shake, target lock and OVERLOAD. Tune it in `FEEL` at the top. |
| `audio.js` | Music and sound effects, generated in code |
| `style.css` | Colors, layout and textures |
| `assets/` | Fonts, textures and project screens |

## Phone number

`private.js` sets the phone number and is ignored by git. The site works without it and just hides the Call button.

## Controls

Arrows and Enter to move, Esc to go back, T for theme, G for dev view, M for sound effects. Gamepad works too.

## Still to do

- Fill in `solved` for each project in `content.js`
- Replace the captured project screens with the originals
- Add the original video files, to host them without Vimeo

## Credits

- Sci-fi UI Pack is published on Fab by Chiaka Chima. Weapons are the property of Chigraphical Illustrations.
- Warlord was a client project. Client details are under NDA.
- Fonts: Tektur and Chakra Petch, both under the SIL Open Font License.
