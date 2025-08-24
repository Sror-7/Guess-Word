import { Main } from "./main.js";

export class UiManager {
  letterCount: number = 4;
  private main: Main;
  private allowKeyInput: boolean = true;
  constructor(main: Main) {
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

  private handleKeyDown(e: KeyboardEvent) {
    if (!this.allowKeyInput) return;
    console.log("O");
    const letter = e.key;

    if (/^[a-zA-Z]$/.test(letter) && letter.length === 1) {
      this.main.GameInfo.typeLetter(letter);
    } else if (e.code === "Backspace") {
      this.main.GameInfo.removeLetter();
    } else if (e.code === "Enter") {
      this.main.GameInfo.submitWord(this.preventKeyDownEvent.bind(this));
    }
  }
  public addListenerAtStartGameButton() {
    let btnStartGame = document.querySelector(
      ".introduction-game .play button"
    );

    btnStartGame?.addEventListener("click", () => {
      if (btnStartGame.parentElement)
        btnStartGame.parentElement.classList.add("display-n");

      document
        .querySelector(".introduction-game .choose-letter-count")
        ?.classList.remove("display-n");
      this.addListenerAtChooseButtons();
    });
  }
  private addListenerAtChooseButtons() {
    this.addListenerAtMinusAndPlusBtns();
    this.addListenerAtLetterCountButton();
  }

  private addListenerAtMinusAndPlusBtns() {
    const btnMinus = document.querySelector(
      ".introduction-game .choose-letter-count .btn-minus"
    ) as HTMLButtonElement;
    const btnPlus = document.querySelector(
      ".introduction-game .choose-letter-count .btn-plus"
    ) as HTMLButtonElement;
    const counterValue = document.querySelector(
      ".introduction-game .choose-letter-count .letter-count"
    ) as HTMLButtonElement;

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
  private addListenerAtLetterCountButton() {
    let btnLetterCount = document.querySelector(
      ".introduction-game .choose-letter-count .letter-count"
    );

    btnLetterCount?.addEventListener("click", () => {
      let intro = document.querySelector(".introduction-game");
      if (intro) intro.classList.add("display-n");

      let gameReveiwScreen = document.querySelector(
        ".game-review-screen"
      ) as HTMLElement;
      if (gameReveiwScreen) gameReveiwScreen.style.display = "grid";

      this.addEventListnersAtElements();
      this.CreateBoxesOfLetters();
      this.main.startPlaying(this.letterCount);
    });
  }
  private CreateBoxesOfLetters() {
    const rowContainer = document.querySelector(
      ".row-container"
    ) as HTMLElement;

    // إنشاء 6 صفوف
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
    console.log("init");
    // this.addListnerAtLetterBoxes();
    this.init();
  }
  private addListnerToMenueSettingsElement() {
    let menue = document.querySelector(".game-review-screen .menue-icon");
    menue?.addEventListener("click", function () {
      let settings = document.querySelector(
        ".game-review-screen .settings"
      ) as HTMLElement;
      if (settings) settings.classList.toggle("display-b");
    });
  }
  private addEventListnerAtGiveUpButton() {
    let btnGiveUp = document.querySelector(".buttons .give-up");

    btnGiveUp?.addEventListener("click", () => {
      let wordStatus = document.querySelector(".word-status");
      // startNewRound();
      if (wordStatus)
        wordStatus.textContent = "The word is: " + this.main.GameInfo.GameWord;

      this.main.GameInfo.giveUp();
    });
  }
  private addEventListnerAtMuteIcon() {
    console.log("mut");
    let mute = document.querySelector(".game-review-screen .settings .mute");
    mute?.addEventListener("click", function () {
      let icon = document.querySelector(
        ".game-review-screen .settings .mute i"
      ) as HTMLElement;
      if (icon) {
        icon.classList.toggle("fa-volume-off");
        icon.classList.toggle("fa-volume-high");
      }
    });
    console.log("fut");
  }
  private addEventListnersAtElements() {
    this.addListnerToMenueSettingsElement();
    this.addEventListnerAtGiveUpButton();
    this.addEventListnerAtMuteIcon();
  }
}
