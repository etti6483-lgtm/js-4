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
}

const test = new GameInfo("איש תלוי", "🔤", 3, "#");
console.log(test.describe());
console.log(test.isFromLesson(1));