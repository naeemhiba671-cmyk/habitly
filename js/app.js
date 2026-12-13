'use strict';

// Keep the Week 2 storage key so existing saved habits are not lost.
const STORAGE_KEY = 'habitly-week2-habits';
const THEME_STORAGE_KEY = 'habitly-theme';

const DEFAULT_HABITS = [
  { id: 'habit-water', name: 'Drink more water', emoji: '💧', subtitle: 'Take care of your body' },
  { id: 'habit-reading', name: 'Read 10 pages', emoji: '📚', subtitle: 'A little learning every day' },
  { id: 'habit-meditate', name: 'Meditate', emoji: '🧘', subtitle: 'Make room for calm' },
  { id: 'habit-walk', name: 'Go for a walk', emoji: '🏃', subtitle: 'Get moving, feel refreshed' },
  { id: 'habit-sleep', name: 'Sleep by 11 PM', emoji: '🌙', subtitle: 'Give tomorrow a fresh start' }
];

const FALLBACK_QUOTES = [
  { quote: 'Great things are done by a series of small things brought together.', author: 'Vincent van Gogh' },
  { quote: 'It always seems impossible until it is done.', author: 'Nelson Mandela' },
  { quote: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
  { quote: 'Small daily improvements are the key to staggering long-term results.', author: 'Unknown' }
];

const todayDate = document.getElementById('todayDate');
const overviewDate = document.getElementById('overviewDate');
const habitForm = document.getElementById('habitForm');
const habitNameInput = document.getElementById('habitName');
const emojiPicker = document.getElementById('emojiPicker');
const formMessage = document.getElementById('formMessage');
const habitsGrid = document.getElementById('habitsGrid');
const emptyState = document.getElementById('emptyState');
const filterEmptyState = document.getElementById('filterEmptyState');
const filterButtons = document.getElementById('filterButtons');
const filterResult = document.getElementById('filterResult');
const weeklyChart = document.getElementById('weeklyChart');
const dailyQuote = document.getElementById('dailyQuote');
const quoteAuthor = document.getElementById('quoteAuthor');
const themeToggle = document.getElementById('themeToggle');
const themeColorMeta = document.getElementById('themeColorMeta');

let previousStreaks = new Map();

let selectedEmoji = '🌱';
let activeFilter = 'all';
let habits = loadHabits();

// Return a local calendar date in YYYY-MM-DD format.
function getDateString(daysAgo = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayDate() {
  return getDateString(0);
}

// Pure function: count consecutive completed dates from today, or yesterday
// when today has not been completed yet.
function calculateStreak(completedDates) {
  if (!Array.isArray(completedDates) || completedDates.length === 0) return 0;

  const completed = new Set(completedDates);
  let daysAgo = completed.has(getDateString(0)) ? 0 : 1;
  let streak = 0;

  while (completed.has(getDateString(daysAgo))) {
    streak += 1;
    daysAgo += 1;
  }
  return streak;
}

function getLastSevenDays() {
  return Array.from({ length: 7 }, (_, index) => {
    const daysAgo = 6 - index;
    const date = getDateString(daysAgo);
    // Use local midday to avoid timezone shifts when deriving the weekday.
    const localDate = new Date(`${date}T12:00:00`);
    return {
      date,
      day: localDate.toLocaleDateString(undefined, { weekday: 'short' }),
      isToday: daysAgo === 0
    };
  });
}

function getWeeklyData() {
  const days = getLastSevenDays();
  const totalHabits = habits.length;

  return days.map(day => {
    const completed = totalHabits
      ? habits.filter(habit => habit.completedDates.includes(day.date)).length
      : 0;
    const percentage = totalHabits ? Math.round((completed / totalHabits) * 100) : 0;
    return { ...day, completed, percentage };
  });
}

function getWeeklyCompletionRate() {
  if (habits.length === 0) return 0;
  const completedHabitDays = getWeeklyData().reduce((sum, day) => sum + day.completed, 0);
  return Math.round((completedHabitDays / (habits.length * 7)) * 100);
}

function formatToday() {
  return new Date().toLocaleDateString(undefined, {
    weekday: 'long', day: 'numeric', month: 'long'
  });
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return `habit-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadHabits() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      const today = getTodayDate();
      return DEFAULT_HABITS.map((habit, index) => ({
        ...habit,
        completedDates: index < 3 ? [today] : []
      }));
    }

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(item => item && typeof item.id === 'string' &&
        typeof item.name === 'string' && typeof item.emoji === 'string')
      .map(item => ({
        id: item.id,
        name: item.name,
        emoji: item.emoji,
        subtitle: typeof item.subtitle === 'string' ? item.subtitle : '',
        completedDates: Array.isArray(item.completedDates)
          ? [...new Set(item.completedDates.filter(date =>
              typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)))]
          : []
      }));
  } catch (error) {
    console.warn('Habitly could not read saved habits. Starting with sample habits.', error);
    return DEFAULT_HABITS.map((habit, index) => ({
      ...habit,
      completedDates: index < 3 ? [getTodayDate()] : []
    }));
  }
}

function saveHabits() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    return true;
  } catch (error) {
    console.error('Habitly could not save your habits.', error);
    showMessage('Your browser could not save changes. Check your storage settings.', true);
    return false;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[character]);
}

function createHabitCard(habit) {
  const today = getTodayDate();
  const completed = habit.completedDates.includes(today);
  const streak = calculateStreak(habit.completedDates);
  const safeName = escapeHTML(habit.name);
  const safeEmoji = escapeHTML(habit.emoji);
  const safeId = escapeHTML(habit.id);

  return `
    <article class="habit-card ${completed ? 'completed' : ''}" data-habit-id="${safeId}">
      <div class="habit-card-top">
        <span class="habit-emoji" aria-hidden="true">${safeEmoji}</span>
        <span class="status-pill ${completed ? 'done' : ''}">
          <span></span>${completed ? 'Done today' : 'Up next'}
        </span>
      </div>
      <h3>${safeName}</h3>
      <p class="habit-subtitle">${habit.subtitle ? escapeHTML(habit.subtitle) : 'A little progress every day'}</p>
      <div class="streak-line"><span aria-hidden="true">🔥</span><strong class="streak-value" data-streak="${streak}">${streak}</strong> ${streak === 1 ? 'day' : 'days'} streak</div>
      <div class="habit-bottom">
        <span class="habit-tag">${completed ? 'You showed up today ✨' : 'Ready when you are'}</span>
        <div class="card-actions">
          <button class="complete-button" type="button" data-action="toggle" aria-pressed="${completed}" aria-label="${completed ? 'Mark ' + safeName + ' as not completed today' : 'Mark ' + safeName + ' as completed today'}">
            ${completed ? 'Completed ✓' : 'Complete ＋'}
          </button>
          <button class="delete-button" type="button" data-action="delete" aria-label="Delete ${safeName}" title="Delete habit">×</button>
        </div>
      </div>
    </article>`;
}

function getVisibleHabits() {
  const today = getTodayDate();
  if (activeFilter === 'done') {
    return habits.filter(habit => habit.completedDates.includes(today));
  }
  if (activeFilter === 'pending') {
    return habits.filter(habit => !habit.completedDates.includes(today));
  }
  return habits;
}

function renderFilters() {
  filterButtons.querySelectorAll('[data-filter]').forEach(button => {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function renderWeeklyChart() {
  const weeklyData = getWeeklyData();

  weeklyChart.innerHTML = weeklyData.map(day => `
    <div class="chart-column ${day.isToday ? 'today' : ''}" title="${day.date}: ${day.percentage}% completed">
      <div class="bar-area">
        <span class="bar-value">${day.percentage}%</span>
        <div class="chart-bar" style="height: ${day.percentage}%"></div>
      </div>
      <span class="bar-day">${escapeHTML(day.day)}</span>
    </div>
  `).join('');

  weeklyChart.setAttribute('aria-label',
    `Last seven days completion: ${weeklyData.map(day => `${day.day} ${day.percentage}%`).join(', ')}`);

  const hasHabits = habits.length > 0;
  document.getElementById('chartNote').textContent = hasHabits
    ? 'Each bar shows the share of your habits completed on that day.'
    : 'Add a habit to start building your weekly progress.';
}

function renderStats() {
  const today = getTodayDate();
  const total = habits.length;
  const done = habits.filter(habit => habit.completedDates.includes(today)).length;
  const remaining = total - done;
  const percentage = total ? Math.round((done / total) * 100) : 0;
  const bestStreak = total
    ? Math.max(...habits.map(habit => calculateStreak(habit.completedDates)))
    : 0;

  document.getElementById('doneCount').innerHTML = `${done}<span>/${total}</span>`;
  document.getElementById('bestStreak').innerHTML = `${bestStreak} <small>${bestStreak === 1 ? 'day' : 'days'}</small>`;
  document.getElementById('weeklyRate').innerHTML = `${getWeeklyCompletionRate()}<span>%</span>`;
  document.getElementById('progressBar').style.width = `${percentage}%`;
  document.getElementById('progressMessage').textContent =
    total === 0 ? 'Add a habit to begin' :
    done === total ? 'Wonderful — all habits completed!' :
    done > 0 ? 'You are building a rhythm' : 'Every small step counts';

  document.getElementById('habitCount').textContent = `${total} ${total === 1 ? 'habit' : 'habits'}`;
  document.getElementById('overviewDate').textContent = `TODAY · ${formatToday().toUpperCase()}`;
}

function renderHabits() {
  const visibleHabits = getVisibleHabits();
  const hasAnyHabits = habits.length > 0;

  renderStats();
  renderWeeklyChart();
  renderFilters();

  habitsGrid.innerHTML = visibleHabits.map(createHabitCard).join('');
  visibleHabits.forEach(habit => {
    const card = habitsGrid.querySelector(`[data-habit-id="${CSS.escape(habit.id)}"]`);
    const currentStreak = calculateStreak(habit.completedDates);
    const oldStreak = previousStreaks.get(habit.id);
    const streakElement = card ? card.querySelector('.streak-value') : null;
    if (streakElement && oldStreak !== undefined && oldStreak !== currentStreak) {
      streakElement.classList.add('streak-bump');
    }
    previousStreaks.set(habit.id, currentStreak);
  });
  habitsGrid.hidden = visibleHabits.length === 0;
  emptyState.hidden = hasAnyHabits;
  filterEmptyState.hidden = !hasAnyHabits || visibleHabits.length > 0;

  filterResult.textContent = hasAnyHabits
    ? `Showing ${visibleHabits.length} of ${habits.length}`
    : '';
}

function showMessage(message, isError = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle('error', isError);
}

function addHabit(event) {
  event.preventDefault();
  const name = habitNameInput.value.trim();

  if (!name) {
    showMessage('Please enter a habit name before adding it.', true);
    habitNameInput.focus();
    return;
  }

  const duplicate = habits.some(habit =>
    habit.name.toLocaleLowerCase() === name.toLocaleLowerCase()
  );
  if (duplicate) {
    showMessage('You already have this habit. Try a different name.', true);
    habitNameInput.focus();
    return;
  }

  habits.unshift({
    id: createId(),
    name,
    emoji: selectedEmoji,
    subtitle: '',
    completedDates: []
  });

  saveHabits();
  renderHabits();
  habitForm.reset();
  habitNameInput.focus();
  showMessage(`"${name}" has been added. You've got this!`);
}

function toggleHabit(id) {
  const habit = habits.find(item => item.id === id);
  if (!habit) return;

  const today = getTodayDate();
  if (habit.completedDates.includes(today)) {
    habit.completedDates = habit.completedDates.filter(date => date !== today);
  } else {
    habit.completedDates.push(today);
  }

  saveHabits();
  renderHabits();
  const updatedCard = habitsGrid.querySelector(`[data-habit-id="${CSS.escape(id)}"]`);
  const completeButton = updatedCard ? updatedCard.querySelector('.complete-button') : null;
  if (completeButton) {
    completeButton.classList.remove('pop-animation');
    void completeButton.offsetWidth;
    completeButton.classList.add('pop-animation');
  }
}

function deleteHabit(id) {
  const habit = habits.find(item => item.id === id);
  if (!habit) return;

  const shouldDelete = window.confirm(`Delete "${habit.name}"? This habit will be removed from your list.`);
  if (!shouldDelete) return;

  habits = habits.filter(item => item.id !== id);
  saveHabits();
  renderHabits();
  showMessage(`"${habit.name}" was deleted.`);
}

function handleHabitGridClick(event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const card = button.closest('[data-habit-id]');
  if (!card) return;

  const id = card.dataset.habitId;
  if (button.dataset.action === 'toggle') toggleHabit(id);
  if (button.dataset.action === 'delete') deleteHabit(id);
}

function handleFilterClick(event) {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderHabits();
}

function handleEmojiSelection(event) {
  const button = event.target.closest('.emoji-option');
  if (!button) return;

  selectedEmoji = button.dataset.emoji;
  emojiPicker.querySelectorAll('.emoji-option').forEach(option => {
    const isSelected = option === button;
    option.classList.toggle('selected', isSelected);
    option.setAttribute('aria-pressed', String(isSelected));
  });
}

async function loadDailyQuote() {
  dailyQuote.textContent = 'Loading your daily inspiration...';
  quoteAuthor.textContent = '';

  try {
    const response = await fetch('https://dummyjson.com/quotes/random');
    if (!response.ok) throw new Error(`Quote request failed: ${response.status}`);
    const data = await response.json();
    if (!data || typeof data.quote !== 'string' || !data.quote.trim()) {
      throw new Error('The quote service returned an unexpected response.');
    }
    dailyQuote.textContent = `“${data.quote}”`;
    quoteAuthor.textContent = data.author ? `— ${data.author}` : '';
  } catch (error) {
    console.warn('Could not load the daily quote. Showing a saved quote instead.', error);
    const fallback = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)];
    dailyQuote.textContent = `“${fallback.quote}”`;
    quoteAuthor.textContent = `— ${fallback.author}`;
  }
}


function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  } catch (error) {
    console.warn('Habitly could not read the saved theme preference.', error);
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function applyTheme(theme, shouldSave = false) {
  const isDark = theme === 'dark';
  if (isDark) {
    document.documentElement.dataset.theme = 'dark';
  } else {
    delete document.documentElement.dataset.theme;
  }

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    const icon = themeToggle.querySelector('.theme-toggle-icon');
    const label = themeToggle.querySelector('.theme-toggle-label');
    if (icon) icon.textContent = isDark ? '☀' : '☾';
    if (label) label.textContent = isDark ? 'Light mode' : 'Dark mode';
  }

  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#0B1220' : '#F8FAFC');
  }

  if (shouldSave) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.warn('Habitly could not save the theme preference.', error);
    }
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
}

function initializeApp() {
  todayDate.textContent = formatToday();
  overviewDate.textContent = `TODAY · ${formatToday().toUpperCase()}`;
  applyTheme(getSavedTheme());
  themeToggle.addEventListener('click', toggleTheme);
  habitForm.addEventListener('submit', addHabit);
  habitsGrid.addEventListener('click', handleHabitGridClick);
  filterButtons.addEventListener('click', handleFilterClick);
  emojiPicker.addEventListener('click', handleEmojiSelection);

  renderHabits();
  loadDailyQuote();
}

initializeApp();
