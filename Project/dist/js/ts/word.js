export class Word {
    static getRandomWord(length) {
        let wordsArray;
        if (length === 4) {
            wordsArray = this.words4;
        }
        else if (length === 5) {
            wordsArray = this.words5;
        }
        else {
            wordsArray = this.words6;
        }
        const randomIndex = Math.floor(Math.random() * wordsArray.length);
        return wordsArray[randomIndex];
    }
    static isWordExists(word) {
        let w = word.toLowerCase();
        return (this.words4.includes(w) ||
            this.words5.includes(w) ||
            this.words6.includes(w));
    }
    static showWordStatus(status) {
        let wordStatus = document.querySelector(".word-status");
        if (wordStatus)
            wordStatus.textContent = status;
    }
}
Word.words4 = [
    "game",
    "love",
    "dark",
    "jump",
    "tree",
    "milk",
    "fish",
    "blue",
    "cool",
    "rock",
    "snow",
    "wind",
    "fire",
    "time",
    "ring",
    "frog",
    "bear",
    "wolf",
    "moon",
    "star",
    "pain",
    "hope",
    "fear",
    "rain",
    "road",
    "hill",
    "boat",
    "dust",
    "bird",
    "gift",
    "mask",
    "lamp",
    "card",
    "book",
    "coin",
    "bell",
    "clay",
    "wall",
    "hand",
    "door",
];
Word.words5 = [
    "apple",
    "sweet",
    "world",
    "stone",
    "grape",
    "train",
    "light",
    "smile",
    "dream",
    "water",
    "brick",
    "blade",
    "glass",
    "magic",
    "lucky",
    "river",
    "peace",
    "cloud",
    "shine",
    "plant",
    "crown",
    "power",
    "heart",
    "storm",
    "flame",
    "voice",
    "scale",
    "track",
    "start",
    "horse",
    "cabin",
    "sword",
    "beach",
    "candy",
    "fight",
    "laser",
    "movie",
    "piano",
    "shirt",
    "tower",
];
Word.words6 = [
    "banana",
    "planet",
    "rocket",
    "castle",
    "magnet",
    "forest",
    "silver",
    "danger",
    "orange",
    "gentle",
    "battle",
    "castle",
    "circle",
    "flavor",
    "singer",
    "winter",
    "spirit",
    "flower",
    "chance",
    "double",
    "parade",
    "random",
    "travel",
    "hunter",
    "glance",
    "luxury",
    "pirate",
    "modern",
    "buffer",
    "pocket",
    "guitar",
    "broken",
    "smooth",
    "switch",
    "summer",
    "golden",
    "system",
    "school",
    "market",
    "planet",
];
