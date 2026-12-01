# Weekly fund display

A calm, full-screen display for the mosque TVs that shows congregants whether the
masjid has met its weekly running costs, with a PayNow QR code so they can give on the spot.

Masjid Hajjah Rahimabi Kebun Limau. Weekly need: **$8,000** (salaries, electricity bills and programme expenses).

A water jar fills as the week's collection grows. Below the target it is dusk and the
status reads "$X more needed". At or above the target it is daylight and the status reads "Target met".
Each new gift in the sheet makes a gentle shower of drops fall into the jar and shows "+$amount".

It is one self-contained file: `index.html`. Open it full-screen in the TV browser (or from a USB stick).

## Set it up

1. **Make a Google Sheet.** Column A is the week label (for example `30 Nov`), column B is the amount collected.
   Add a new row each week and update the last row as gifts arrive. A header row is fine.
2. **Publish it.** File, Share, Publish to web, choose the sheet and **CSV**, then copy the link.
3. **Open the display and press `D`** (or tap the top-left corner three times). Paste the CSV link, the
   mosque's PayNow UEN, the name to show under the QR, and the weekly target, then Save.

The screens check the sheet every 60 seconds. Google can take a few minutes to publish an edit.

### Settings for many TVs

Put the settings in the page address so every TV can use the same link:

```
index.html?sheet=<csv link>&uen=<UEN>&name=<name under QR>&ref=<payment reference>&target=8000
```

| Setting  | Meaning                                                          |
|----------|------------------------------------------------------------------|
| `sheet`  | Published Google Sheet CSV link                                  |
| `uen`    | PayNow UEN of the mosque                                         |
| `name`   | Name shown under the QR (max 25 letters)                         |
| `ref`    | Reference that appears in the bank statement (default MASJIDFUND)|
| `target` | Weekly amount needed (default 8000)                              |
| `poll`   | Seconds between sheet checks (minimum 15, default 60)            |

Until a UEN is set, the QR is a clearly marked sample. Until a sheet is connected, a banner says the figures are samples.

## Keys

- `D` opens settings and the preview tools (preview any amount, simulate a gift).

## Screen sizes

The display fits itself to whatever size or shape the browser window is: 4K, 1080p, a short window with browser bars, 4:3, ultra-wide, tablets and phones. On wide windows the jar is on the left and the amount and QR are on the right. On tall or narrow windows everything stacks in one column (it scrolls if the window is very short). Resizing the window re-fits it within a second. For a TV, press F11 for full screen.

## Before it goes on the TVs

- Scan the QR with your own banking app and check the payee and reference are right.
- If the sheet cannot be reached, the screen keeps the last known figures and says it is offline.
- The page reloads itself every night at 3:30 am and asks the TV to stay awake.

## How it works

Every moving part that carries meaning is driven by the sheet: the water level (collected divided by the weekly
target, matching the ruler beside the jar), the dusk-to-day colours, the bubble stream, and the shower when a gift arrives.
The cloud, glow and floating lights are decoration only.

The QR follows the Singapore PayNow (SGQR) format for a UEN, with the payer free to choose the amount.
The QR code generator is [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase (MIT), included in the file.
