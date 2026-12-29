// ג - מצאי את השגיאות
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  describe() {
    return "המחיר: " + this.price; // תיקון 1: היה חסר this
  }
}

const item = {
  price: 12,
  amount: 3,
  total() { // תיקון 2: בפונקציית חץ this לא מצביע על האובייקט
    return this.price * this.amount;
  }
};

const bread = new Product("חלה", 12); // תיקון 3: היה חסר new
const sale = { ...bread }; // תיקון 4: עותק, כדי לא לשנות את המקור
sale.price = 10;

const text = JSON.stringify(bread);
const data = JSON.parse(text);

console.log(bread.describe());
console.log(item.total());
console.log(bread.price);
console.log(sale.price);

// תיקון 5: ל-data אין מתודות, לכן יוצרים מופע חדש
const restored = new Product(data.name, data.price);
console.log(restored.describe());