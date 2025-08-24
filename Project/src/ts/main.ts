// import { Word } from "./word.js";
import { UiManager } from "./UiManager.js";
import { Game } from "./game.js";

export class Main {
  rounds: { GameWord: string; PTS: number }[] = [];
  GameInfo: Game;
  UiManager: UiManager;
  constructor() {
    this.UiManager = new UiManager(this);
  }

  public startPlaying(letterCount: number) {
    this.GameInfo = new Game(letterCount, 100, this.onRoundFinished.bind(this));
  }
  public StartTheCode() {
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
  // endGame() {
  //   for (let i: number = 0; i < this.rounds.length; i++) {
  //     console.log("-------------------");
  //     console.log("Word: " + this.rounds[i].GameWord);
  //     console.log("PTS: " + this.rounds[i].PTS);
  //     console.log("-------------------");
  //   }
  // }
  endGame() {
    let gameReview = document.querySelector(
      ".game-review-screen"
    ) as HTMLElement;
    gameReview.style.display = "none";

    let EndGame = document.querySelector(".end-game") as HTMLElement;
    if (EndGame) EndGame.style.display = "flex";

    let infobox: HTMLElement = document.querySelector(".end-game .info-box");

    for (let i: number = 0; i < this.rounds.length; i++) {
      let wordCont: HTMLElement = document.createElement("div");
      wordCont.classList.add("word");

      let h3: HTMLElement = document.createElement("h3");
      h3.textContent = "Word : " + (i + 1).toString();

      let wordspan: HTMLElement = document.createElement("span");
      wordspan.classList.add("word-span");
      wordspan.textContent = "Word: " + this.rounds[i].GameWord;

      let ptsspan: HTMLElement = document.createElement("span");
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
    let btnRestart: HTMLElement = document.querySelector(
      ".end-game .button button"
    );

    btnRestart.addEventListener("click", function (e) {
      window.location.reload();
    });
  }
}
let main: Main = new Main();
main.StartTheCode();
