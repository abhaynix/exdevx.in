try {
  const theme = localStorage.getItem('exdevx-theme');
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.content = isDark ? '#0A0A0A' : '#FAFAFA';
  });
} catch {
  document.documentElement.classList.remove('dark');
  document.documentElement.style.colorScheme = 'light';
}
