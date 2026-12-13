# Habitly-Daily Habit Tracker

Habitly is a responsive daily habit tracker designed to help users build consistency, manage everyday routines, track habit streaks, and understand their progress over time.

**Live Website:** [https://naeemhiba671-cmyk.github.io/habitly/](https://naeemhiba671-cmyk.github.io/habitly/)

**GitHub Repository:** [https://github.com/naeemhiba671-cmyk/habitly](https://github.com/naeemhiba671-cmyk/habitly)

## Screenshots

### Dark Mode
![Habitly Dark Mode](assets/DarkMode.png)

### Application Preview

![Habitly Preview 1](assets/Image1.png)

![Habitly Preview 2](assets/Image2.png)

![Habitly Preview 3](assets/Image3.png)

![Habitly Preview 4](assets/Image4.png)

## Features

- **Habit Management:** Add new habits with names and selectable emojis.
- **Daily Tracking:** Mark habits as complete or incomplete for the current day.
- **Habit Deletion:** Delete habits with a confirmation prompt.
- **Data Persistence:** Save habit records using browser localStorage.
- **Streak Tracking:** Calculate consecutive-day completion streaks.
- **Progress Dashboard:** Display today's completion, best streak, and weekly completion rate.
- **Weekly Insights:** Visualize habit completion over the last seven days.
- **Habit Filters:** Filter habits by All Habits, Done Today, and Pending.
- **Daily Inspiration:** Load an inspirational quote with a built-in fallback.
- **Dark and Light Mode:** Switch themes, with the initial theme following system preferences.
- **Theme Persistence:** Remember the selected theme using localStorage.
- **UI Animations:** Add animations to habit cards, completion buttons, chart bars, and streak changes.
- **Reduced Motion:** Respect visitors' reduced-motion preferences.
- **Responsive Design:** Adapt the interface to different screen sizes.
- **Accessibility:** Include accessible button labels and visible keyboard focus indicators.

## Technologies Used

- HTML5
- CSS3 (custom properties, media queries, transitions, and animations)
- Vanilla JavaScript
- Browser localStorage
- Fetch API
- Google Fonts — Inter

## Project Structure

```text
habitly/
├── index.html
├── README.md
├── assets/
│   ├── DarkMode.png
│   ├── Image1.png
│   ├── Image2.png
│   ├── Image3.png
│   └── Image4.png
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. View the application in your browser.

## Existing Data Compatibility

Habitly uses the localStorage key `habitly-week2-habits` to maintain compatibility with saved habit data from earlier project versions when the browser origin remains unchanged.

The selected theme preference is stored separately using `habitly-theme`.

Browser storage depends on the protocol, hostname, and port. Avoid clearing browser site data if you want to preserve existing progress.

## Deployment

Habitly is deployed using **GitHub Pages**.

- **Live Website:** https://naeemhiba671-cmyk.github.io/habitly/
- **Source Code:** https://github.com/naeemhiba671-cmyk/habitly
- **Deployment Branch:** `main`
- **Deployment Folder:** `/ (root)`

## Final Testing Checklist

- [ ] Add a habit and confirm it appears.
- [ ] Complete and uncomplete a habit.
- [ ] Delete a habit and confirm the prompt appears.
- [ ] Refresh the page and confirm habits remain saved.
- [ ] Check streaks, dashboard statistics, filters, and weekly insights.
- [ ] Switch between light and dark themes.
- [ ] Refresh the page and confirm the selected theme is remembered.
- [ ] Test system light and dark preferences on a first visit.
- [ ] Test the layout at 360px width without horizontal scrolling.
- [ ] Check that buttons are at least 44px tall.
- [ ] Test keyboard navigation and visible focus indicators.
- [ ] Enable reduced-motion preferences and check animations.
- [ ] Test the deployed website in a private/incognito window and on a mobile device.

---

**Project:** Habitly-Daily Habit Tracker  
**Internship:** CodGen Frontend Development Internship  
**Repository:** [naeemhiba671-cmyk/habitly](https://github.com/naeemhiba671-cmyk/habitly)
