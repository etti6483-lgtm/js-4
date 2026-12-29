// ב
class GameInfo {
  constructor(title, emoji, lesson, link) {
    this.title = title;
    this.emoji = emoji;
    this.lesson = lesson;
    this.link = link;
    this.addedAt = new Date();
  }

  describe() {
    return `${this.title} | שיעור ${this.lesson} ${this.emoji}`;
  }

  isFromLesson(lesson) {
    return this.lesson === lesson;
  }
    card() {
    return `
      <div class="game-card">
        <div class="game-icon">${this.emoji}</div>
        <h2>${this.title}</h2>
        <span class="badge">שיעור ${this.lesson}</span>
        <span class="date">נוסף ב-${this.addedAt.toLocaleDateString("he-IL")}</span>
        <a class="play" href="${this.link}">למשחק</a>
      </div>
    `;
  }
}

const test = new GameInfo("איש תלוי", "🔤", 3, "#");
console.log(test.describe());
console.log(test.isFromLesson(1));
const catalog = [
  new GameInfo("משחק ניחושים", "🔢", 1, "https://etti6483-lgtm.github.io/js-1/part-c.html"),
  new GameInfo("משחק ניחושים משודרג", "🔟", 1, "https://etti6483-lgtm.github.io/js-1/part-d.html"),
  new GameInfo("איש תלוי", "🔤", 3, "https://etti6483-lgtm.github.io/-js-3/"),
  new GameInfo("איש תלוי משודרג", "🔠", 3, "https://etti6483-lgtm.github.io/js-3-2/")
];
function fromLesson(list, lesson) {
  const result = [];
  for (const game of list) {
    if (game.isFromLesson(lesson)) {
      result.push(game);
    }
  }
  return result;
}
const ALL_LESSONS = 0; // המספר של כפתור "הכול"

function render(list, selected) {
  let cards = "";
  for (const game of list) {
    cards += game.card();
  }

  document.body.innerHTML = `
    <h1>המשחקים שלי</h1>
    <p class="subtitle">כל המשחקים שבניתי בשיעורי JS</p>
    <div class="filters">
      <button class="${selected === ALL_LESSONS ? "active" : ""}" onclick="showLesson(${ALL_LESSONS})">הכול</button>
      <button class="${selected === 1 ? "active" : ""}" onclick="showLesson(1)">שיעור 1</button>
      <button class="${selected === 3 ? "active" : ""}" onclick="showLesson(3)">שיעור 3</button>
    </div>
    <div class="games">${cards}</div>
  `;
}

function showLesson(n) {
  if (n === ALL_LESSONS) {
    render(catalog, n);
  } else {
    render(fromLesson(catalog, n), n);
  }
}

showLesson(ALL_LESSONS);
const JSON_SPACES = 2;

// אובייקטים לטקסט
const text = JSON.stringify(catalog, null, JSON_SPACES);
console.log(text);

// טקסט בחזרה לאובייקטים
const data = JSON.parse(text);
console.log(data[0].title);
console.log(typeof data[0].addedAt);
// התאריך הפך למחרוזת, כי ב-JSON אין סוג של תאריך

// data[0].describe();
// לא עובד, כי JSON שומר רק נתונים ולא מתודות

const first = new GameInfo(data[0].title, data[0].emoji, data[0].lesson, data[0].link);
console.log(first.describe());