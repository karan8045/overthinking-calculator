# Overthinking Calculator

[Try the calculator](https://karan8045.github.io/overthinking-calculator/)

Ask for 2 + 2 and wait while a pocket calculator consults 47 imaginary mathematicians. If you have somewhere to be, switch to Normal Calculator.

![The calculator with a green LCD, animated eyes and an overthinking slider](docs/calculator.png)

## Things to try

- Choose from ten personalities. Try the same question in Corporate Calculator and Indian Parent.
- Slide overthinking from 0% to 1000%. The wait tops out at ten seconds. Skip it with **Just Give Me the Answer**.
- Try 404, 42, π, √−1 or 0 ÷ 0. Poke the eyes or keep pressing equals.
- Select **Share** after a calculation to download a PNG or copy the result with a link.
- Explore trophies, history, optional sound and dark mode in the toolbar. Animation respects the system reduced-motion preference.

## Run locally

Use Node.js 24 and npm. No credentials or environment variables are needed.

```sh
git clone https://github.com/karan8045/overthinking-calculator.git
cd overthinking-calculator
npm ci
npm run dev
```

Open http://localhost:3000. To check the production export, run `npm run build` followed by `npm run preview`. The service worker runs in production on localhost or HTTPS. Load once online and let the cache finish installing before going offline.

## Keyboard

| Key | Action |
| --- | --- |
| Enter or = | Calculate |
| Esc / Backspace | Clear / delete |
| * or x, /, ^ | Multiply, divide, raise to a power |
| P / R | Pi / square root |
| ? | Open shortcuts |
| Cmd or Ctrl + V | Replace the display with a pasted expression |

The ± key changes the sign of the whole expression. Percentages follow Math.js conventions, so 200 + 10% gives 220. The display scrolls horizontally for long numbers.

## Tests

```sh
npm test
npm run build
npm run e2e
```

Playwright starts a temporary preview server on port 3193 and uses Google Chrome. Alternatively, run `npx playwright install chromium` and `BROWSER_CHANNEL=chromium npm run e2e`. Set `TEST_URL` to a deployed app URL with its trailing slash to test that deployment instead.

## Design and data

- Next.js App Router, TypeScript and Tailwind CSS produce static files. Framer Motion, Lucide, SVG and Web Audio handle the interactions.
- `lib/math.ts` checks characters, expression size and Math.js syntax tree nodes before evaluation. Only arithmetic, square roots and numeric constants are supported. Real calculations use 48 significant digits internally and display up to 32. Complex results display up to 14. Expressions are limited to 96 characters, five percentage signs and six powers. Undefined results and syntax errors have separate messages.
- `lib/dialogue.ts` groups 324 lines by personality and context, with separate special replies. The dialogue never determines the mathematical result.
- `lib/input.ts` handles editing and keyboard mappings. `lib/share.ts` draws the downloadable card on a local canvas.
- Preferences, trophies and the latest 60 calculations stay in browser local storage. Use **History → Clear history** to remove calculations. Clearing site data also resets the preferences, trophies and offline cache. There is no API, account, analytics script or server database.

## Deploy

**Vercel** — Import this repository as a Next.js project, use Node.js 24 and set the build command to `npm run build` so the service worker is generated. The static output is in `out/`. Leave BASE_PATH unset for a root deployment.

**GitHub Pages** — This repository serves the root of the gh-pages branch. To update that branch from a clean checkout on macOS or Linux, run the following after testing. For a fork, substitute the repository name in BASE_PATH and use your own remote URL.

```sh
BASE_PATH=/overthinking-calculator npm run build
git clone --single-branch --branch gh-pages https://github.com/karan8045/overthinking-calculator.git ../calculator-pages
cp -R out/. ../calculator-pages/
git -C ../calculator-pages add .
git -C ../calculator-pages commit -m "Update calculator site"
git -C ../calculator-pages push
```

For a new site, publish the contents of `out/` including `.nojekyll` to an empty branch first, then select that branch in Settings → Pages. Always rebuild without BASE_PATH before using the local preview at the root.
