/*
1.
*/
// let count = 0;

// const logger = (str) => {
//   console.log(`I'm ${str}!`);
// };

// let idTimeout = setTimeout(() => {
//   logger('setTimeout');
// }, 2000);

// clearTimeout(idTimeout);

// let idInterval = setInterval(() => {
//   count++;
//   logger('setInterval');
//   if (count === 10) clearInterval(idInterval);
// }, 2000);

/*
 2.
*/
// let idTimeout;

// const logger = (str) => {
//   console.log(`I'm ${str}!`);
//   idTimeout = setTimeout(() => {
//     logger('setTimeout');
//   }, 500);
// };

// logger('setTimeout');

/*
 3.
*/
// let active = true;
// let idTimeout;
// const logger = (str) => {
//   if (active) {
//     console.log(`I'm ${str}!`);
//     idTimeout = setTimeout(() => {
//       logger('setTimeout');
//     }, 500);
//   } else {
//     clearTimeout(idTimeout);
//   }
// };

// document.addEventListener('click', () => {
//   active = !active;
//   logger('setTimeout');
// });
// logger('setTimeout');

/*
4.
*/
const baloon = document.querySelector('.baloon');
const parachute = document.querySelector('.parachute');
const btn = document.querySelector('.btn');
const reset = document.querySelector('.reset');

let count = 0;
let idInterval;
let active = false;

const flyAnimate = () => {
  count++;
  console.log(count);

  idInterval = requestAnimationFrame(flyAnimate);
  // parachute.style.top = count + 'px';
  // baloon.style.left = count * 1.5 + 'px';
  // if (count < 250) setTimeout(flyAnimate, 10);
  if (count < 250) {
    parachute.style.top = count + 'px';
    baloon.style.left = count * 3 + 'px';
  } else if (count < 400) {
    baloon.style.left = count * 3 + 'px';
  } else {
    // clearInterval(idInterval);
    cancelAnimationFrame(idInterval);
  }
};
// flyAnimate();
// idInterval = setInterval(flyAnimate, 150);
btn.addEventListener('click', () => {
  if (active) {
    cancelAnimationFrame(idInterval);
    active = false;
    btn.textContent = 'Запустить';
  } else {
    idInterval = requestAnimationFrame(flyAnimate);
    active = true;
    btn.textContent = 'Остановить';
  }
});
// flyAnimate();
reset.addEventListener('click', () => {
  count = 0;
  parachute.style.top = 0;
  baloon.style.left = 0;
});
