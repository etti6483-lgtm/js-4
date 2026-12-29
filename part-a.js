// חלק א
const hangman = {
  title: "איש תלוי",
  lesson: 3,
  emoji: "🔤",
  plays: 0,
  describe() {
    return `${this.title}  | "שיעור" ${this.lesson} ${this.emoji}`;
  },
  play() {
    this.plays++
    return this.plays
  }
}
console.log(hangman.describe())
hangman.play()
hangman.play()


function withTitle(game, title) {
  const newgame = { ...game }
  newgame.title = title
  return newgame
}
const upgraded=withTitle(hangman, "איש תלוי משודרג")
console.log(upgraded.describe())
console.log(hangman.describe())
console.log(upgraded===hangman)//false

function printDetails(obj) {
  let count = 0;
  for (const key of Object.keys(obj)) {
    if (typeof obj[key] !== 'function') {
      console.log(`${key}: ${obj[key]}`);
      count++;
    }
  }
  console.log(`יש ${count} שדות של נתונים`);
}
printDetails(hangman);
const games = [
  { title: "משחק ניחושים", lesson: 1, minutes: 35 },
  { title: "משחק ניחושים משודרג", lesson: 1, minutes: 25 },
  { title: "איש תלוי", lesson: 3, minutes: 40 },
  { title: "איש תלוי משודרג", lesson: 3, minutes: 30 }
];

const MINUTES_LONG = 35;
let total = 0;
let longest = games[0];
let longCount = 0;

for (const game of games) {
  total += game.minutes;

  if (game.minutes > longest.minutes) {
    longest = game;
  }

  if (game.minutes >= MINUTES_LONG) {
    longCount++;
  }
}

console.log(total);          
console.log(longest.title);  
console.log(longCount);      
