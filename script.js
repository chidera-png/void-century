const btn = document.getElementById('btn');
const status = document.getElementById('status');

const lines = [
  'Request status: denied.',
  'Request status: denied harder.',
  'Request status: please stop asking.',
  'Request status: the Gorosei said no.'
];

let i = 0;
btn.addEventListener('click', () => {
  i = (i + 1) % lines.length;
  status.textContent = lines[i];
});
