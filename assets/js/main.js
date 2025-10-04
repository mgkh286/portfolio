
function toggleMenu(){
  const list = document.getElementById('navList');
  list.classList.toggle('open');
}

function setActiveLink(){
  const page = document.body.dataset.page;
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href');
    if(href && href.indexOf(page) !== -1) a.classList.add('active');
    if(page === 'home' && href === 'index.html') a.classList.add('active');
  });
}

function toggleTheme(){
  const html = document.documentElement;
  const current = html.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

(function init(){
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
  document.addEventListener('DOMContentLoaded', setActiveLink);
})();

function handleSubmit(e){
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  alert('Thanks! This demo stores data locally. Hook this form to Formspree/Netlify/n8n.\n\n' + JSON.stringify(data, null, 2));
  e.target.reset();
  return false;
}
