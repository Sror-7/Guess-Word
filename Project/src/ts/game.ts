import { Word } from "./word.js";
import { Main } from "./main.js";
export class Game {
  public row: number = 0;
  public column: number = 0;
  public userWord: string = "";
  public GameWord: string = "Sror";
  public letterCount: number = 4;
  public PTS: number = 100;
  public rows: NodeListOf<HTMLElement>;
  public boxes: NodeListOf<HTMLElement>;

  onFinishRound: (round: { GameWord: string; PTS: number }) => void;

  // constructor() {
  //   this.rows = document.querySelectorAll(".game-box .row");
  //   this.boxes = this.rows[this.row].querySelectorAll(".game-cell");
  // }
  constructor(
    LetterCount: number,
    pts: number,
    onFinishRound: (round: { GameWord: string; PTS: number }) => void
  ) {
    this.letterCount = LetterCount;
    this.GameWord = Word.getRandomWord(this.letterCount);
    this.PTS = pts;
    this.onFinishRound = onFinishRound;

    this.rows = document.querySelectorAll(".game-box .row");
    this.boxes = this.rows[this.row].querySelectorAll(".game-cell");
  }

  // addListnerAtLetterBoxes() {
  //   const thisObj = this;

  //   this.rows = document.querySelectorAll(
  //     ".game-box .row"
  //   ) as NodeListOf<HTMLElement>;
  //   this.boxes = this.rows[this.row].querySelectorAll(
  //     ".game-cell"
  //   ) as NodeListOf<HTMLElement>;

  //   let lC = this.letterCount;

  //   document.addEventListener("keydown", function (e) {
  //     let box: HTMLElement;

  //     if (
  //       e.key.length === 1 &&
  //       /^[a-zA-Z]$/.test(e.key) &&
  //       thisObj.column < lC
  //     ) {
  //       box = thisObj.boxes[thisObj.column] as HTMLElement;

  //       box.textContent = e.key.toUpperCase();

  //       if (thisObj.column < lC) thisObj.column++;
  //     } else if (e.code === "Backspace" && thisObj.column > 0) {
  //       box = thisObj.boxes[thisObj.column - 1] as HTMLElement;

  //       box.textContent = "";

  //       if (thisObj.column > 0) thisObj.column--;
  //     } else if (e.code === "Enter") {
  //       if (thisObj.column == lC) {
  //         if (thisObj.row < thisObj.rows.length) {
  //           thisObj.column = 0;

  //           for (let i = 0; i < thisObj.boxes.length; i++)
  //             thisObj.userWord += thisObj.boxes[i].textContent.toString();

  //           if (
  //             !thisObj.CheckifWordExistInDictionary(
  //               thisObj.userWord,
  //               thisObj.boxes
  //             )
  //           ) {
  //             thisObj.userWord = "";
  //             return;
  //           } else if (
  //             thisObj.GameWord.toLowerCase() == thisObj.userWord.toLowerCase()
  //           ) {
  //             thisObj.CheckingLettersOfTheWord(thisObj.GameWord, thisObj.boxes);
  //             setTimeout(() => {
  //               thisObj.startNewRound();
  //             }, 2000);
  //             return;
  //           }
  //           Word.showWordStatus("");
  //           thisObj.CheckingLettersOfTheWord(thisObj.GameWord, thisObj.boxes);

  //           thisObj.row++;
  //           if (thisObj.row < thisObj.rows.length)
  //             thisObj.boxes =
  //               thisObj.rows[thisObj.row].querySelectorAll(".game-cell");
  //           else {
  //             setTimeout(() => {
  //               thisObj.startNewRound();
  //             }, 3000);
  //           }
  //         }
  //       }
  //       thisObj.userWord = "";
  //     }
  //   });
  // }

  typeLetter(letter: string) {
    console.log(letter + " " + this.boxes.length);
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

  submitWord(onComplete: () => void) {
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

  public giveUp() {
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
  private CheckifWordExistInDictionary(
    userWord: string,
    boxes: NodeListOf<HTMLElement>
  ): boolean {
    if (!Word.isWordExists(userWord)) {
      Array.from(boxes).forEach((el) => (el.textContent = ""));
      Word.showWordStatus("Word isn't exist in dictionary.");
      return false;
    }
    return true;
  }
  private CheckingLettersOfTheWord() {
    this.GameWord = this.GameWord.toUpperCase();
    for (let i: number = 0; i < this.GameWord.length; i++) {
      let currentLetter = this.boxes[i].textContent;

      currentLetter?.toLowerCase();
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
  private ChangeScore() {
    let userPTS: HTMLElement = document.querySelector(
      ".game-details .points-progress .points"
    ) as HTMLElement;
    if (userPTS.textContent) {
      userPTS.textContent = this.PTS.toString() + "PTS";
    }
  }
  public RestartAllSettings() {
    this.GameWord = Word.getRandomWord(this.letterCount);
    this.PTS = 100;
    this.row = 0;
    this.column = 0;
    Word.showWordStatus("");
    this.boxes = this.rows[this.row].querySelectorAll(
      ".game-cell"
    ) as NodeListOf<HTMLElement>;

    let userPTS: HTMLElement = document.querySelector(
      ".game-details .points-progress .points"
    ) as HTMLElement;
    if (userPTS) {
      userPTS.textContent = "100PTS";
    }

    let roundCount: HTMLElement = document.querySelector(
      ".game-settings-left .trying"
    ) as HTMLElement;
    if (roundCount.textContent) {
      let num: number = parseInt(roundCount.textContent.toString());
      roundCount.textContent = (num + 1).toString();
    }

    this.EmptyRowBoxes();
  }
  private EmptyRowBoxes() {
    let rows = document.querySelectorAll(
      ".game-box .row"
    ) as NodeListOf<HTMLElement>;
    let boxes = rows[0].querySelectorAll(
      ".game-cell"
    ) as NodeListOf<HTMLElement>;

    for (let i: number = 0; i < rows.length; i++) {
      boxes = rows[i].querySelectorAll(".game-cell") as NodeListOf<HTMLElement>;
      for (let j: number = 0; j < boxes.length; j++) {
        let box = boxes[j] as HTMLElement;
        box.classList.remove("correct");
        box.classList.remove("wrong");
        box.classList.remove("exists");
        box.textContent = "";
      }
    }
  }
}
