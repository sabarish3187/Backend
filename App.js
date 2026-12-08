document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic time-based greeting
  const greeting = document.getElementById('greeting');
  if (greeting) {
    const hour = new Date().getHours();
    if (hour < 12) greeting.textContent = '☀️ Good Morning';
    else if (hour < 18) greeting.textContent = '👋 Good Afternoon';
    else greeting.textContent = '✨ Good Evening';
  }

  // 2. Dark / Light Mode Toggle
  const themeBtn = document.getElementById('theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    });
  }

  // 3. Staggered fade-in animation for cards
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('visible');
    }, index * 150);
  });
});
