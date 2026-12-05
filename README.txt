# Habitly — Week 3: Streaks & Insights

A responsive habit tracker built with HTML, CSS and vanilla JavaScript for the CodGen Frontend Development Internship.

## Run the project
1. Download and extract the ZIP file.
2. Open the `Habitly_Week3` folder.
3. Double-click `index.html` to open it in a browser.
4. For best results, use a local development server or your GitHub Pages deployment.

No npm install, build step or chart library is required.

## Week 3 features
- **Streak counter:** Each habit card displays its current consecutive-day streak. If the habit has not been completed today, the streak is counted from yesterday; a missed day resets it to zero.
- **Weekly chart:** A CSS bar chart displays the completion percentage for each of the last seven days, with today highlighted.
- **Live insights:** Done today, Best streak and This week update when habit data changes.
- **Filters:** All, Done today and Pending. The selected filter stays active after adding, completing or deleting habits.
- **Edge cases:** Empty habit lists show zero-valued insights and a zero-height chart without dividing by zero.
- **Week 2 features retained:** Add, validation, emoji selection, complete/uncomplete, delete confirmation, localStorage and daily quote with fallback.


## Data and privacy
Habit data is saved in the browser's localStorage. It remains available in the same browser on the same device, but it is not synchronized between devices. The project keeps the Week 2 storage key (`habitly-week2-habits`) so previously saved Week 2 habits can be loaded.

The daily quote uses the DummyJSON quote endpoint. If the request fails or the device is offline, a built-in fallback quote is shown.

## GitHub Pages deployment
1. Open your existing `habitly` GitHub repository.
2. Replace the old `index.html` and `README.txt` with these Week 3 files.
3. Upload `css/style.css` into the existing `css` folder.
4. Upload `js/app.js` into the existing `js` folder.
5. Confirm that the folder names and file names match the structure above.
6. Open **Settings → Pages** and confirm the source is your `main` branch and the folder is `/(root)`.
7. Wait for GitHub Pages to finish deploying, then open the live site in an incognito/private window.

## Testing checklist
- Add a habit; check that the selected filter remains selected.
- Complete and uncomplete a habit; confirm the card, Done today stat, weekly chart and filters update.
- Delete a habit; confirm the selected filter remains selected.
- Refresh the page; confirm habits and completion dates remain saved.
- Test the All, Done today and Pending filters.
- Test a streak with consecutive dates and with a missed day.
- Delete all habits; confirm Best streak, This week and Done today show zero and the chart remains usable.
- Check the layout on a narrow/mobile screen.

## Streak testing tip
For a temporary test, open the browser developer console and edit a habit's `completedDates` in localStorage by adding date strings in `YYYY-MM-DD` format for consecutive days. Refresh the page to see the streak. Remove the temporary test dates afterwards.
