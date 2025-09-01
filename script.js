const env = document.getElementById('envelope');

function toggleEnvelope() {
  env.classList.toggle('open');
}
function setOpen(state) {
  if (state) {
    env.classList.add('open');
  } else {
    env.classList.remove('open');
  }
}

// Click o toque en cualquier parte del sobre
document.querySelector('.stage').addEventListener('click', toggleEnvelope);
document.querySelector('.stage').addEventListener('touchstart', (e) => {
  e.preventDefault();
  toggleEnvelope();
}, { passive: false });
