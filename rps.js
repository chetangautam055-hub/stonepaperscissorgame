let data = JSON.parse(localStorage.getItem('data')) || {
    wins: 0,
    losses: 0,
    ties: 0
};
updateScore();
//parse converts the json object to javascript object
function playerchose(playerMove) {
    const computerMove = pickComputerMove();

    let result = '';

    if (playerMove === 'scissors') {
    if (computerMove === 'rock') {
      result = 'You LOSE.';
    } else if (computerMove === 'paper') {
      result = 'You WIN.';
    } else if (computerMove === 'scissors') {
      result = 'Tie.';
    }

  } else if (playerMove === 'paper') {
    if (computerMove === 'rock') {
      result = 'You WIN.';
    } else if (computerMove === 'paper') {
      result = 'Tie.';
    } else if (computerMove === 'scissors') {
      result = 'You LOSE.';
    }
    
  } else if (playerMove === 'rock') {
    if (computerMove === 'rock') {
      result = 'Tie.';
    } else if (computerMove === 'paper') {
      result = 'You LOSE.';
    } else if (computerMove === 'scissors') {
      result = 'You WIN.';
    }
  }

  if (result === 'You WIN.') {
    data.wins += 1;
  } else if (result === 'You LOSE.') {
    data.losses += 1;
  } else if (result === 'Tie.') {
    data.ties += 1;
  }
    localStorage.setItem('data', JSON.stringify(data));
    updateScore();
    document.querySelector('.js-result').innerHTML = result;
    document.querySelector('.js-move').innerHTML = `Your Move: <img src="${playerMove}-emoji.png" class="moveimage" > 
        Computer Move : <img src="${computerMove}-emoji.png" class="moveimage">`;
}
function updateScore() {
    document.querySelector('.js-score').innerHTML = `Wins : ${data.wins} , Ties : ${data.ties} , Losses : ${data.losses}`;
}

function pickComputerMove() {
    const randomnum = Math.random();

    let computerMove = '';

    if (randomnum >= 0 && randomnum < 1 / 3) {
        computerMove = 'rock';
    } else if (randomnum >= 1 / 3 && randomnum < 2 / 3) {
        computerMove = 'paper';
    } else if (randomnum >= 2 / 3 && randomnum < 1) {
        computerMove = 'scissors';
    }

    return computerMove;
}