// import { Word } from "./word.js";
import { UiManager } from "./UiManager.js";
import { Game } from "./game.js";
export class Main {
  constructor() {
    this.rounds = [];
    this.UiManager = new UiManager(this);
  }
  startPlaying(letterCount) {
    this.GameInfo = new Game(letterCount, 100, this.onRoundFinished.bind(this));
  }
  StartTheCode() {
    this.UiManager.addListenerAtStartGameButton();
  }
  startNewRound() {
    this.GameInfo.RestartAllSettings();
  }
  onRoundFinished(data) {
    this.rounds.push(data);
    if (this.rounds.length >= 5) {
      this.endGame();
    } else {
      this.startNewRound();
      this.UiManager.allowKeyDownEvent();
    }
  }

  endGame() {
    let gameReview = document.querySelector(".game-review-screen");
    gameReview.style.display = "none";
    let EndGame = document.querySelector(".end-game");
    if (EndGame) EndGame.style.display = "flex";
    let infobox = document.querySelector(".end-game .info-box");
    for (let i = 0; i < this.rounds.length; i++) {
      let wordCont = document.createElement("div");
      wordCont.classList.add("word");
      let h3 = document.createElement("h3");
      h3.textContent = "Word : " + (i + 1).toString();
      let wordspan = document.createElement("span");
      wordspan.classList.add("word-span");
      wordspan.textContent = "Word: " + this.rounds[i].GameWord;
      let ptsspan = document.createElement("span");
      ptsspan.classList.add("pts-span");
      ptsspan.textContent = "PTS: " + this.rounds[i].PTS;
      wordCont.appendChild(h3);
      wordCont.appendChild(wordspan);
      wordCont.appendChild(ptsspan);
      infobox.appendChild(wordCont);
    }
    this.RestartGame();
  }
  RestartGame() {
    let btnRestart = document.querySelector(".end-game .button button");
    btnRestart.addEventListener("click", function (e) {
      window.location.reload();
    });
  }
}
let main = new Main();
main.StartTheCode();
