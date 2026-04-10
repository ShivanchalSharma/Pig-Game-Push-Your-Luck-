'use strict';
const player1 = document.querySelector('.player1');
const player2 = document.querySelector('.player2');
const score1 = document.querySelector('#score1');
const score2 = document.querySelector('#score2');
const current1 = document.querySelector('#current1');
const current2 = document.querySelector('#current2');
const diceDisplay = document.querySelector('.dice');

const display1 = function (num) {
  diceDisplay.src = 'dice-' + num + '.png';
  current1.textContent = Number(current1.textContent) + num;
};

const display2 = function (num) {
  diceDisplay.src = 'dice-' + num + '.png';
  current2.textContent = Number(current2.textContent) + num;
};

//Toggling the Active Player
const switchPlayer = function () {
  player1.classList.toggle('active');
  player2.classList.toggle('active');
};

//Checks if the Player has a sufficient score to be declared the winner
const checkWinner = function (num) {
  document.getElementById(`score${num}`).textContent =
    Number(document.getElementById(`current${num}`).textContent) +
    Number(document.getElementById(`score${num}`).textContent);
  document.getElementById(`current${num}`).textContent = 0;
  if (Number(document.getElementById(`score${num}`).textContent) >= 100) {
    document.querySelector(`.player${num}`).classList.add('winner');
    document.querySelector(`.player${num}`).classList.remove('active');
    alert(`Player${num} Wins!!`);
  }
  switchPlayer();
};
//Resetting the Game
const again = function () {
  score1.textContent = 0;
  score2.textContent = 0;
  current1.textContent = 0;
  current2.textContent = 0;
  player1.classList.add('active');
  player1.classList.remove('winner');
  player2.classList.remove('winner');
  player2.classList.remove('active');
};

//To counter the event of consecutive Hold button clicks
let flag = [];

//Functionality of Dice roll button
document.querySelector('.roll').addEventListener('click', function () {
  if (flag.length === 0) flag.push(true);

  //Generating a random die
  let luckynum = Math.trunc(Math.random() * 6) + 1;

  if (luckynum !== 1 && player1.classList.contains('active')) {
    display1(luckynum);
  } else if (luckynum === 1 && player1.classList.contains('active')) {
    diceDisplay.src = 'dice-1.png';
    current1.textContent = 0;
    switchPlayer();
    flag.pop();
  } else if (luckynum !== 1 && player2.classList.contains('active')) {
    display2(luckynum);
  } else if (luckynum === 1 && player2.classList.contains('active')) {
    diceDisplay.src = 'dice-1.png';
    current2.textContent = 0;
    switchPlayer();
    flag.pop();
  }
});

//Functionality of Hold button
document.querySelector('.hold').addEventListener('click', function () {
  if (flag.length === 1) {
    if (player1.classList.contains('active')) {
      checkWinner(1);
    } else if (player2.classList.contains('active')) {
      checkWinner(2);
    }
  }
  flag.pop();
});

//Functionality of New Game button
document.querySelector('.new').addEventListener('click', function () {
  again();
});
