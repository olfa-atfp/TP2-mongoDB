import mongoose from "mongoose";

mongoose
  .connect("mongodb://127.0.0.1:27017/library_db")
  .then(() => console.log("Connexion réussie"))
  .catch((err) => console.log(err));

// 1. Schéma et modèle Author
const authorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  birthYear: Number,
});
const Author = mongoose.model("Author", authorSchema);

// 2. Schéma et modèle Book
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  pages: Number,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Author",
    required: true,
  },
});
const Book = mongoose.model("Book", bookSchema);

// 3. Schéma et modèle Borrow
const borrowSchema = new mongoose.Schema({
  book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  borrowerName: { type: String, required: true },
  borrowDate: { type: Date, default: Date.now },
  returnDate: Date,
});
const Borrow = mongoose.model("Borrow", borrowSchema);

// 4. Insérer des données
async function seedData() {
  const author1 = await Author.create({
    name: "Victor Hugo",
    email: "hugo@example.com",
    birthYear: 1802,
  });
  const author2 = await Author.create({
    name: "J.K. Rowling",
    email: "rowling@example.com",
    birthYear: 1965,
  });

  const book1 = await Book.create({
    title: "Les Misérables",
    pages: 1200,
    author: author1._id,
  });
  const book2 = await Book.create({
    title: "Notre-Dame de Paris",
    pages: 900,
    author: author1._id,
  });
  const book3 = await Book.create({
    title: "Harry Potter",
    pages: 500,
    author: author2._id,
  });

  await Borrow.create({ book: book1._id, borrowerName: "Ali" });
  await Borrow.create({ book: book3._id, borrowerName: "Sara" });
  await Borrow.create({
    book: book2._id,
    borrowerName: "Ali",
    returnDate: new Date(),
  });

  console.log("Données insérées !");
}
seedData();

// 5. Afficher tous les emprunts avec titre et auteur
async function showBorrows() {
  const borrows = await Borrow.find().populate({
    path: "book",
    populate: { path: "author" },
  });

  console.log(JSON.stringify(borrows, null, 2));
}
showBorrows();
