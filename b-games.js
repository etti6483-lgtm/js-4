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