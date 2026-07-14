const Book = require("../models/Book");

// GET ALL BOOKS (public)
const getBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("createdBy", "name email");
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE BOOK (admin only)
const createBook = async (req, res) => {
  try {
    const { title, author, price, description } = req.body;

    const book = await Book.create({
      title,
      author,
      price,
      description,
      createdBy: req.user.id, // from JWT middleware
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE BOOK (admin only)
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json(book);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// const updateBook = async (req, res) => {
//   try {
//     const book = await Book.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );

//     res.json(book);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// DELETE BOOK (admin only)
const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
};