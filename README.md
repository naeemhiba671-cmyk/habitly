# Habitly — Daily Habit Tracker

Habitly is a responsive daily habit tracker that helps you build consistency, record daily completions, and understand your progress over time.

## Screenshot

Add your own screenshot of the finished application at `assets/habitly-screenshot.png` before submitting. The screenshot should show the app in a browser and ideally include the dashboard and habit cards.

![Habitly application screenshot](assets/habitly-screenshot.png)

## Live link

After publishing the `habitly` repository with GitHub Pages, replace this placeholder with your actual URL:

`https://YOUR-GITHUB-USERNAME.github.io/habitly/`

## Features

- Add habits with a name and selectable emoji
- Mark habits complete or incomplete for the current day
- Delete habits with a confirmation prompt
- Save habit data in browser localStorage
- Calculate consecutive-day streaks for each habit
- Show today's completion, best streak, and weekly completion rate
- Display a seven-day completion chart
- Filter habits by all, done today, and pending
- Load a daily inspirational quote with a built-in fallback
- Light and dark themes, initially following the visitor's system preference
- Remember the selected theme in localStorage
- Animate habit cards, completion buttons, chart bars, and streak changes
- Respect reduced-motion preferences
- Responsive layout with visible keyboard focus styles and accessible button labels

## Tech used

- HTML5
- CSS3 (custom properties, responsive media queries, transitions and animations)
- Vanilla JavaScript
- Browser localStorage
- Fetch API (daily quote)
- Google Fonts — Inter

## Run locally

1. Extract the ZIP file.
2. Open the `Habitly_Week4` folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension.
4. Use the same browser and Live Server address that you used previously if you want to access your existing saved habits.

## Existing data compatibility

The app deliberately keeps the habit storage key `habitly-week2-habits` so saved data from the earlier Habitly weeks can continue to load when the browser origin is unchanged. The theme preference is stored separately under `habitly-theme`.

Browser storage is tied to the site origin (protocol, hostname, and port), not just the folder name. Avoid clearing browser site data if you want to preserve your existing progress.

## Deployment checklist

1. Copy the contents of this folder into your existing GitHub repository named `habitly`.
2. Keep the folder structure exactly as shown below.
3. In GitHub, open **Settings → Pages** and select the branch and root folder used for deployment.
4. Wait for GitHub Pages to publish, then replace the placeholder live link above with your real URL.
5. Open the live site in an incognito/private window and test it on a phone.
6. Capture a screenshot and save it as `assets/habitly-screenshot.png`.

## Project structure

```text
Habitly_Week4/
├── index.html
├── README.md
├── assets/
│   └── (add habitly-screenshot.png here)
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Final testing checklist

- [ ] Add a habit and confirm it appears.
- [ ] Complete and uncomplete a habit.
- [ ] Delete a habit and confirm the prompt appears.
- [ ] Refresh the page and confirm habits remain saved.
- [ ] Check streaks, dashboard numbers, filters, and the weekly chart.
- [ ] Switch themes and refresh to confirm the selected theme is remembered.
- [ ] Test the first visit with both system light and system dark preferences (clear only the theme key if testing; do not clear habit data).
- [ ] Test at 360px wide and confirm there is no horizontal scrolling.
- [ ] Navigate using the keyboard and check visible focus indicators.
- [ ] Enable the operating system's reduced-motion setting and confirm animations are disabled.
- [ ] Test the deployed site in a private/incognito browser window and on a phone.
