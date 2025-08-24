import { Word } from "./word.js";
export class Game {
  constructor(LetterCount, pts, onFinishRound) {
    this.row = 0;
    this.column = 0;
    this.userWord = "";
    this.GameWord = "Sror";
    this.letterCount = 4;
    this.PTS = 100;
    this.letterCount = LetterCount;
    this.GameWord = Word.getRandomWord(this.letterCount);
    this.PTS = pts;
    this.onFinishRound = onFinishRound;
    this.rows = document.querySelectorAll(".game-box .row");
    this.boxes = this.rows[this.row].querySelectorAll(".game-cell");
  }
  typeLetter(letter) {
    if (this.column < this.letterCount) {
      const box = this.boxes[this.column];
      box.textContent = letter.toUpperCase();
      this.column++;
    }
  }
  removeLetter() {
    if (this.column > 0) {
      this.column--;
      const box = this.boxes[this.column];
      box.textContent = "";
    }
  }
  submitWord(onComplete) {
    if (this.column !== this.letterCount) {
      return;
    }
    this.column = 0;
    this.userWord = "";
    for (let i = 0; i < this.boxes.length; i++) {
      this.userWord += this.boxes[i].textContent || "";
    }
    if (!this.CheckifWordExistInDictionary(this.userWord, this.boxes)) {
      this.userWord = "";
      return;
    } else Word.showWordStatus("");
    this.CheckingLettersOfTheWord();
    if (this.GameWord.toLowerCase() === this.userWord.toLowerCase()) {
      onComplete();
      setTimeout(
        () =>
          this.onFinishRound({
            GameWord: this.GameWord,
            PTS: this.PTS,
          }),
        2000
      );
      return;
    }
    this.row++;
    this.userWord = "";
    if (this.row < this.rows.length) {
      this.boxes = this.rows[this.row].querySelectorAll(".game-cell");
    } else {
      onComplete();
      setTimeout(
        () =>
          this.onFinishRound({
            GameWord: this.GameWord,
            PTS: this.PTS,
          }),
        3000
      );
    }
  }
  giveUp() {
    this.PTS = 0;
    this.ChangeScore();
    setTimeout(
      () =>
        this.onFinishRound({
          GameWord: this.GameWord,
          PTS: this.PTS,
        }),
      2000
    );
  }
  CheckifWordExistInDictionary(userWord, boxes) {
    if (!Word.isWordExists(userWord)) {
      Array.from(boxes).forEach((el) => (el.textContent = ""));
      Word.showWordStatus("Word isn't exist in dictionary.");
      return false;
    }
    return true;
  }
  CheckingLettersOfTheWord() {
    this.GameWord = this.GameWord.toUpperCase();
    for (let i = 0; i < this.GameWord.length; i++) {
      let currentLetter = this.boxes[i].textContent;
      currentLetter === null || currentLetter === void 0
        ? void 0
        : currentLetter.toLowerCase();
      if (currentLetter == this.GameWord[i]) {
        this.boxes[i].classList.add("correct");
      } else if (currentLetter && this.GameWord.includes(currentLetter)) {
        this.PTS -= 2;
        this.boxes[i].classList.add("exists");
      } else {
        this.PTS -= 3;
        this.boxes[i].classList.add("wrong");
      }
    }
    this.ChangeScore();
  }
  ChangeScore() {
    let userPTS = document.querySelector(
      ".game-details .points-progress .points"
    );
    if (userPTS.textContent) {
      userPTS.textContent = this.PTS.toString() + "PTS";
    }
  }
  RestartAllSettings() {
    this.GameWord = Word.getRandomWord(this.letterCount);
    this.PTS = 100;
    this.row = 0;
    this.column = 0;
    Word.showWordStatus("");
    this.boxes = this.rows[this.row].querySelectorAll(".game-cell");
    let userPTS = document.querySelector(
      ".game-details .points-progress .points"
    );
    if (userPTS) {
      userPTS.textContent = "100PTS";
    }
    let roundCount = document.querySelector(".game-settings-left .trying");
    if (roundCount.textContent) {
      let num = parseInt(roundCount.textContent.toString());
      roundCount.textContent = (num + 1).toString();
    }
    this.EmptyRowBoxes();
  }
  EmptyRowBoxes() {
    let rows = document.querySelectorAll(".game-box .row");
    let boxes = rows[0].querySelectorAll(".game-cell");
    for (let i = 0; i < rows.length; i++) {
      boxes = rows[i].querySelectorAll(".game-cell");
      for (let j = 0; j < boxes.length; j++) {
        let box = boxes[j];
        box.classList.remove("correct");
        box.classList.remove("wrong");
        box.classList.remove("exists");
        box.textContent = "";
      }
    }
  }
}
