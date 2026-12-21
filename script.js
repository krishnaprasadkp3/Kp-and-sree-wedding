const opening = document.getElementById('opening');
const invitation = document.getElementById('invitation');
const openCard = document.getElementById('open-card');
const music = document.getElementById('wedding-music');
const musicButton = document.getElementById('music-button');
const toast = document.getElementById('toast');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let toastTimer;

document.body.classList.add('locked');
music.volume = 0.65;

function syncMusicButton() {
  const playing = !music.paused;
  musicButton.setAttribute('aria-pressed', String(playing));
  musicButton.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
  musicButton.querySelector('.music-label').textContent = playing ? 'MUSIC ON' : 'MUSIC OFF';
}

function playMusic() {
  const playback = music.play();
  if (playback) playback.catch(syncMusicButton);
}

musicButton.addEventListener('click', () => {
  if (music.paused) playMusic();
  else music.pause();
});
music.addEventListener('play', syncMusicButton);
music.addEventListener('pause', syncMusicButton);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

function openInvitation() {
  if (opening.classList.contains('is-opening')) return;
  playMusic();
  opening.classList.add('is-opening');
  const delay = reducedMotion.matches ? 0 : 1200;
  setTimeout(() => {
    opening.classList.add('is-open');
    invitation.classList.add('is-visible');
    invitation.removeAttribute('inert');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
    invitation.focus({ preventScroll: true });
  }, delay);
}

if (location.hash) {
  opening.classList.add('is-open');
  invitation.classList.add('is-visible');
  invitation.removeAttribute('inert');
  document.body.classList.remove('locked');
}
openCard.addEventListener('click', openInvitation);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const weddingTime = new Date('2027-01-31T10:00:00+05:30').getTime();
function updateCountdown() {
  let remaining = Math.max(0, weddingTime - Date.now());
  const days = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
  const minutes = Math.floor(remaining / 60000); remaining %= 60000;
  const seconds = Math.floor(remaining / 1000);
  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById('share-button').addEventListener('click', async () => {
  const data = {
    title: 'Krishnaprasad & Sreepriya — Wedding Invitation',
    text: 'Together with our families, we invite you to celebrate our wedding on 31 January 2027 in Thrissur.',
    url: location.href.split('#')[0]
  };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(data.url); showToast('Invitation link copied'); }
  } catch (error) {
    if (error.name !== 'AbortError') showToast('Could not share the invitation');
  }
});

const calendar = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN',
  'CALSCALE:GREGORIAN',
  'BEGIN:VEVENT',
  'UID:krishnaprasad-sreepriya-wedding-20270131',
  'DTSTAMP:20261221T000000Z',
  'DTSTART:20270131T043000Z',
  'DTEND:20270131T053000Z',
  'SUMMARY:Krishnaprasad and Sreepriya - Wedding Ceremony',
  'LOCATION:Aruttayil Bhagavathy Temple\\, Chiyyaram\\, Thrissur',
  'DESCRIPTION:Thalikettu ceremony between 10:00 AM and 11:00 AM IST.',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'UID:krishnaprasad-sreepriya-lunch-20270131',
  'DTSTAMP:20261221T000000Z',
  'DTSTART:20270131T053000Z',
  'DTEND:20270131T083000Z',
  'SUMMARY:Krishnaprasad and Sreepriya - Wedding Lunch',
  'LOCATION:Nehru Nagar Community Hall\\, Kuriachira\\, Thrissur',
  'DESCRIPTION:Wedding gathering and lunch from 11:00 AM to 2:00 PM IST.',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'UID:krishnaprasad-sreepriya-reception-20270131',
  'DTSTAMP:20261221T000000Z',
  'DTSTART:20270131T113000Z',
  'DTEND:20270131T153000Z',
  'SUMMARY:Krishnaprasad and Sreepriya - Wedding Reception',
  'LOCATION:Thalore Service Co-operative Bank Auditorium\\, Thalore\\, Thrissur',
  'DESCRIPTION:Reception from 5:00 PM to 9:00 PM IST.',
  'END:VEVENT', 'END:VCALENDAR', ''
].join('\r\n');
const calendarLink = document.getElementById('calendar-link');
calendarLink.href = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }));
calendarLink.download = 'krishnaprasad-sreepriya-wedding.ics';
