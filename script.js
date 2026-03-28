// Headline cycling
const headlines = [
    "Aspiring Web Developer",
    "Passionate About Coding",
    "Future Software Engineer"
  ];
  
  let index = 0;
  const headlineElem = document.getElementById('headline');
  function cycleHeadline() {
    headlineElem.textContent = headlines[index];
    index = (index + 1) % headlines.length;
  }
  cycleHeadline();
  setInterval(cycleHeadline, 3000);
  
  // Dark mode toggle
  const toggleBtn = document.getElementById('darkModeToggle');
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')){
      toggleBtn.textContent = 'Light Mode';
    } else {
      toggleBtn.textContent = 'Dark Mode';
    }
  });
  