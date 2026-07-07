const toggleBtn = document.getElementById('theme-toggle');

toggleBtn.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  
  if (currentTheme === 'light') {
    document.documentElement.removeAttribute('data-theme');
    toggleBtn.textContent = 'Light Mode';
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    toggleBtn.textContent = 'Dark Mode';
  }
});

