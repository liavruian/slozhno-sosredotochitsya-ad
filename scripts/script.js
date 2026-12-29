
const THEME_KEY = 'theme';

const THEMES = ['light', 'auto', 'dark'];

const root = document.documentElement;

function getSavedTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (THEMES.includes(savedTheme)) {
    return savedTheme;
  }

  return 'auto';
}

function setActiveButton(buttons, theme) {
  buttons.forEach((button) => {
    const isActive = button.classList.contains(
      `header__theme-menu-button_type_${theme}`
    );

    button.classList.toggle(
      'header__theme-menu-button_active',
      isActive
    );

    button.disabled = isActive;
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function setTheme(theme, buttons) {
  if (!THEMES.includes(theme)) {
    theme = 'auto';
  }

  root.classList.remove('theme-light', 'theme-dark');

  if (theme === 'light') {
    root.classList.add('theme-light');
  }

  if (theme === 'dark') {
    root.classList.add('theme-dark');
  }

  localStorage.setItem(THEME_KEY, theme);

  setActiveButton(buttons, theme);
}

document.addEventListener('DOMContentLoaded', () => {
  const buttons = [
    ...document.querySelectorAll(
      '.header__theme-menu-button'
    ),
  ];

  const savedTheme = getSavedTheme();

  setTheme(savedTheme, buttons);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const themeClass = [...button.classList].find(
        (className) => className.includes('_type_')
      );

      if (!themeClass) {
        return;
      }

      const selectedTheme = themeClass.split('_type_')[1];

      setTheme(selectedTheme, buttons);
    });
  });
});
