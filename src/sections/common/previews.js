// Plays the project videos without weighing on the page:
// - only the row being looked at moves, a little above the middle
// - videos start one after another, so there is one download at a time
// - nothing starts while the page is scrolling
// - if the page still loses frames, a single video is left playing
const SETTLE = 180;
// Chrome drops the page to 30 fps on its own when every video on screen is 30 fps.
// That is not a slow device, so each row keeps one video at 60 and the limit sits below 30.
const SLOW_FRAME = 40;

const cards = new Set(); // { element, video, src, visible }
let limit = 4;
let brakes = 0;
let timer = 0;
let round = 0;

const middle = ({ element }) => {
  const box = element.getBoundingClientRect();
  return box.top + box.height / 2;
};

function chosen() {
  const visible = [...cards].filter((card) => card.visible);
  if (!visible.length || document.hidden) return [];
  const center = window.innerHeight * 0.4;
  const places = visible.map((card) => ({ card, y: middle(card) }));
  const row = places.reduce((best, place) => (Math.abs(place.y - center) < Math.abs(best.y - center) - 1 ? place : best)).y;
  return places
    .filter(({ y }) => Math.abs(y - row) < 40)
    .map(({ card }) => card)
    .sort((a, b) => a.element.getBoundingClientRect().left - b.element.getBoundingClientRect().left)
    .slice(0, limit);
}

function started(video) {
  return new Promise((resolve) => {
    const done = () => {
      clearTimeout(wait);
      video.removeEventListener('playing', done);
      video.removeEventListener('error', done);
      resolve();
    };
    const wait = setTimeout(done, 6000);
    video.addEventListener('playing', done);
    video.addEventListener('error', done);
  });
}

async function update() {
  const turn = ++round;
  const next = chosen();
  for (const card of cards) if (!next.includes(card)) card.video.pause();
  for (const { video, src } of next) {
    if (!video.paused) continue;
    if (!video.src) video.src = src;
    const ready = started(video);
    // The browser may refuse to play (battery saver): the image stays
    video.play().catch(() => {});
    await ready;
    if (turn !== round) return;
  }
  if (next.length > 1) watch(turn);
}

// Two slow stretches in a row, once the row is playing, mean a slow device
function watch(turn) {
  const STRETCH = 1500;
  let first = 0;
  let frames = 0;
  let slow = 0;
  const count = (now) => {
    if (turn !== round || slow < 0) return;
    first ||= now;
    if (now - first >= STRETCH) {
      slow = (now - first) / frames > SLOW_FRAME ? slow + 1 : -1;
      if (slow === 2) {
        limit = 1;
        brakes += 1;
        update();
        return;
      }
      first = now;
      frames = 0;
    }
    frames += 1;
    requestAnimationFrame(count);
  };
  setTimeout(() => requestAnimationFrame(count), 500);
}

// A one-off slowdown is forgiven on the next scroll, a second one is not
function schedule() {
  if (brakes < 2) limit = 4;
  clearTimeout(timer);
  timer = setTimeout(update, SETTLE);
}

const observer = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const card = [...cards].find(({ element }) => element === target);
    if (!card) continue;
    card.visible = isIntersecting;
    if (!isIntersecting) card.video.pause();
  }
  schedule();
}, { threshold: 0.5 });

export function addPreview(element, video, src) {
  const card = { element, video, src, visible: false };
  if (!cards.size) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
  }
  cards.add(card);
  observer.observe(element);
  return () => {
    observer.unobserve(element);
    cards.delete(card);
    video.pause();
    if (cards.size) return;
    round += 1;
    clearTimeout(timer);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    document.removeEventListener('visibilitychange', schedule);
  };
}
