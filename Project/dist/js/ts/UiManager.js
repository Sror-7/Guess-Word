export class UiManager {
  constructor(main) {
    this.letterCount = 4;
    this.allowKeyInput = true;
    this.main = main;
  }
  preventKeyDownEvent() {
    this.allowKeyInput = false;
  }
  allowKeyDownEvent() {
    this.allowKeyInput = true;
  }
  init() {
    document.addEventListener("keydown", this.handleKeyDown.bind(this));
  }
  handleKeyDown(e) {
    if (!this.allowKeyInput) return;
    const letter = e.key;
    if (/^[a-zA-Z]$/.test(letter) && letter.length === 1) {
      this.main.GameInfo.typeLetter(letter);
    } else if (e.code === "Backspace") {
      this.main.GameInfo.removeLetter();
    } else if (e.code === "Enter") {
      this.main.GameInfo.submitWord(this.preventKeyDownEvent.bind(this));
    }
  }
  addListenerAtStartGameButton() {
    let btnStartGame = document.querySelector(
      ".introduction-game .play button"
    );
    btnStartGame === null || btnStartGame === void 0
      ? void 0
      : btnStartGame.addEventListener("click", () => {
          var _a;
          if (btnStartGame.parentElement)
            btnStartGame.parentElement.classList.add("display-n");
          (_a = document.querySelector(
            ".introduction-game .choose-letter-count"
          )) === null || _a === void 0
            ? void 0
            : _a.classList.remove("display-n");
          this.addListenerAtChooseButtons();
        });
  }
  addListenerAtChooseButtons() {
    this.addListenerAtMinusAndPlusBtns();
    this.addListenerAtLetterCountButton();
  }
  addListenerAtMinusAndPlusBtns() {
    const btnMinus = document.querySelector(
      ".introduction-game .choose-letter-count .btn-minus"
    );
    const btnPlus = document.querySelector(
      ".introduction-game .choose-letter-count .btn-plus"
    );
    const counterValue = document.querySelector(
      ".introduction-game .choose-letter-count .letter-count"
    );
    btnMinus.addEventListener("click", () => {
      if (this.letterCount > 4) {
        this.letterCount--;
        counterValue.textContent = this.letterCount.toString() + " Letter";
      }
    });
    btnPlus.addEventListener("click", () => {
      if (this.letterCount < 6) {
        this.letterCount++;
        counterValue.textContent = this.letterCount.toString() + " Letter";
      }
    });
    counterValue.textContent = this.letterCount.toString() + " Letter";
  }
  addListenerAtLetterCountButton() {
    let btnLetterCount = document.querySelector(
      ".introduction-game .choose-letter-count .letter-count"
    );
    btnLetterCount === null || btnLetterCount === void 0
      ? void 0
      : btnLetterCount.addEventListener("click", () => {
          let intro = document.querySelector(".introduction-game");
          if (intro) intro.classList.add("display-n");
          let gameReveiwScreen = document.querySelector(".game-review-screen");
          if (gameReveiwScreen) gameReveiwScreen.style.display = "grid";
          this.addEventListnersAtElements();
          this.CreateBoxesOfLetters();
          this.main.startPlaying(this.letterCount);
        });
  }
  CreateBoxesOfLetters() {
    const rowContainer = document.querySelector(".row-container");
    for (let row = 0; row < 6; row++) {
      const row = document.createElement("div");
      row.classList.add("row");
      for (let col = 0; col < this.letterCount; col++) {
        const cell = document.createElement("div");
        cell.classList.add("game-cell");
        row.appendChild(cell);
      }
      rowContainer.appendChild(row);
    }
    this.init();
  }
  addListnerToMenueSettingsElement() {
    let menue = document.querySelector(".game-review-screen .menue-icon");
    menue === null || menue === void 0
      ? void 0
      : menue.addEventListener("click", function () {
          let settings = document.querySelector(
            ".game-review-screen .settings"
          );
          if (settings) settings.classList.toggle("display-b");
        });
  }
  addEventListnerAtGiveUpButton() {
    let btnGiveUp = document.querySelector(".buttons .give-up");
    btnGiveUp === null || btnGiveUp === void 0
      ? void 0
      : btnGiveUp.addEventListener("click", () => {
          let wordStatus = document.querySelector(".word-status");
          if (wordStatus)
            wordStatus.textContent =
              "The word is: " + this.main.GameInfo.GameWord;
          this.main.GameInfo.giveUp();
        });
  }
  addEventListnerAtMuteIcon() {
    let mute = document.querySelector(".game-review-screen .settings .mute");
    mute === null || mute === void 0
      ? void 0
      : mute.addEventListener("click", function () {
          let icon = document.querySelector(
            ".game-review-screen .settings .mute i"
          );
          if (icon) {
            icon.classList.toggle("fa-volume-off");
            icon.classList.toggle("fa-volume-high");
          }
        });
  }
  addEventListnersAtElements() {
    this.addListnerToMenueSettingsElement();
    this.addEventListnerAtGiveUpButton();
    this.addEventListnerAtMuteIcon();
  }
}
