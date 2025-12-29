let scoreA = document.getElementById("score-a");
let scoreB = document.getElementById("score-b");
let teamAScore = 0;
let teamBScore = 0;

function addPointsA(points) {
  teamAScore += points;
  scoreA.textContent = teamAScore;
}

function addPointsB(points) {
  teamBScore += points;
  scoreB.textContent = teamBScore;
}

function resetScores() {
  teamAScore = 0;
  teamBScore = 0;
  scoreA.textContent = teamAScore;
  scoreB.textContent = teamBScore;
}
