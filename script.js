'use strict';

const greeting = document.querySelector('.greeting');
const currentDay = document.querySelector('.current-day');
const currentTime = document.querySelector('.current-time');
const daysLeft = document.querySelector('.days-left');

const dateNow = new Date();
const newYear = new Date(`31 december ${dateNow.getFullYear()}`);

const pluralRules = new Intl.PluralRules('ru');
const forms = {
  one: 'день',
  few: 'дня',
  many: 'дней',
};

const formatter = new Intl.DateTimeFormat('ru', {
  weekday: 'long',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: 'numeric',
  second: 'numeric',
  hour12: true,
});

const formatDays = (count) => {
  const category = pluralRules.select(count);
  return `${count} ${forms[category]}`;
};

if (dateNow.getHours() > 6 && dateNow.getHours() < 12) {
  greeting.textContent = 'Доброе утро!';
} else if (dateNow.getHours() > 12 && dateNow.getHours() < 18) {
  greeting.textContent = 'Добрый день!';
} else if (dateNow.getHours() > 18 && dateNow.getHours() < 22) {
  greeting.textContent = 'Добрый вечер!';
} else {
  greeting.textContent = 'Доброй ночи!';
}

const updateTime = () => {
  const dateNow = new Date();
  let formattedDate = formatter.format(dateNow);
  const date = formattedDate.split(', ');
  currentDay.textContent = date[0];
  currentTime.textContent = date[2];
};
const intervalId = setInterval(updateTime, 1000);
updateTime();
daysLeft.textContent = formatDays(
  Math.floor((newYear - dateNow) / 1000 / 60 / 60 / 24),
);
