# portfolio27 design

Status: approved and built, 23 December 2026.

## Goal

A single, fast, readable page for recruiters, developers and friends: who Emil is, what they have built, how to get in touch.

## Page, top to bottom

1. **Intro.** Name and text at the same size (17–20px), name in bold with a small gap below it. No headline.
   > Software Engineer in Sweden, currently at Fortnox. Before that, Boardeaser and Tieto. Outside work I build little things on the web and share them here. Some are useful, some are just for fun.

   Tieto, Boardeaser and Fortnox are links, each with its small colour icon.
2. **Highlighted apps.** Coloured panels with white text inside (dark on Ledig's yellow) and phone screenshots cropped at the bottom edge. Kvitt is full width with two screens; Stark and Ledig share the row below, one third and two thirds. Ledig is best on a big screen, so it shows its calendar for the whole year instead of a phone. Small tablets have two equal columns and phones one, and there Ledig shows a close-up of the calendar. The whole panel is the link.
3. **Other projects.** A full-width list: icon, name, description, and the year it was started on the right. On phones the year sits next to the name, and long descriptions have a shorter version so they fit on one line. Newest first: Benchwarm, JSON Viewer, Nebula, Interstellar, Orion, Blabber, Quotes API, Quotes New Tab.
4. **Contact.** A small grey copyright on the left. On the right, a GitHub link, and the email address, which copies on click and shows a small confirmation. Not a mail link.

## Look

- Inter, self-hosted.
- Light or dark follows the visitor's system setting. No toggle. Screenshots switch to match.

| | Light | Dark |
|---|---|---|
| Page | `#FFFFFF` | `#0B0B0C` |
| Text | `#15171A` | `#F1F2F4` |
| Secondary text | `#5F636B` | `#9DA0A8` |
| Kvitt | `#0B6B45` | `#0F3B2A` |
| Stark | `#C81E2E` | `#45151C` |
| Ledig | `#FFCE2B`, text `#2E2600` | `#3B2F08` |

- Favicon: a bold Inter E in a rounded square, black and white, inverted in dark browsers. Drawn as a shape, so it doesn't depend on Inter being installed. The E is centered and close to Inter's own proportions. The social sharing image shows only the E, name and one-line description, no projects.

## Motion

- Panels: on hover, phones and Ledig's calendar lift slightly and an arrow appears in the top right corner.
- List: light row background and a small arrow on hover. Icons stay still.
- "Page not found": the whole page in Kvitt's colour, with a large 404 cropped at the bottom edge. The digits bob slowly.
- The front page fades in and rises slightly from top to bottom when it loads, once, in just over a second. After that nothing on it moves by itself. All motion is off for visitors who prefer reduced motion.

## Technology

- Astro, building to static HTML with plain CSS. The only scripts are email copying and Plausible.
- Projects live in one data file, so adding or promoting one is a small edit.
- Screenshots are stored in the project and served in modern formats at the sizes needed.
- Plausible stays, with the same domain setting. It also counts clicks on links to other sites, and copied emails.
- Same Apache hosting as today, by uploading `dist`. The front page has one address, `https://emilcarlsson.se`. Unknown addresses show a small "Page not found" page. Subfolders and subdomains keep working as before.

## Done when

- Lighthouse scores 95 or higher in all four categories on mobile.
- All content is readable with JavaScript turned off.
- Works from 320px to wide desktop, in light and dark, and with a keyboard.
- All links work, and Plausible registers visits.

## Not included

Blog, project detail pages, contact form, theme toggle, automatic screenshot updates.
