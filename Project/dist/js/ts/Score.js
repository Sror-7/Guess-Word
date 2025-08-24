export class Score {
    constructor(pts) {
        this.PTS = pts;
    }
    ChangeScore() {
        let userPTS = document.querySelector(".game-details .points-progress .points");
        if (userPTS.textContent) {
            userPTS.textContent = this.PTS.toString();
        }
    }
}
