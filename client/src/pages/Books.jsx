import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Books() {
  const [books, setBooks] = useState([]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [editingBookId, setEditingBookId] = useState(null);

  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");

    navigate("/login");
  };

  const fetchBooks = async () => {
    try {
      const response = await api.get("/books");
      setBooks(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddBook = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.post(
        "/books",
        {
          title,
          author,
          price,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);

      await fetchBooks();

      setTitle("");
      setAuthor("");
      setPrice("");
      setDescription("");
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteBook = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await api.delete(`/books/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    await fetchBooks();
  } catch (error) {
    console.error(error);
  }
};

const handleEditBook = (book) => {
  setEditingBookId(book._id);

  setTitle(book.title);
  setAuthor(book.author);
  setPrice(book.price);
  setDescription(book.description);
};

const handleUpdateBook = async () => {
  try {
    const token = localStorage.getItem("token");

    await api.put(
      `/books/${editingBookId}`,
      {
        title,
        author,
        price,
        description,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    await fetchBooks();

    setEditingBookId(null);

    setTitle("");
    setAuthor("");
    setPrice("");
    setDescription("");
  } catch (error) {
    console.error(error);
  }
};



  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div>
      <h2>Books Page</h2>

      <button onClick={handleLogout}>Logout</button>

      <br />
      <br />

      {role === "admin" && (
        <div>
          <h3>Admin Panel</h3>

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <br />
          <br />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <br />
          <br />

         <button
  onClick={
    editingBookId
      ? handleUpdateBook
      : handleAddBook
  }
>
  {editingBookId ? "Update Book" : "Add Book"}
</button>
          <hr />
        </div>
      )}

      {books.map((book) => (
  <div key={book._id}>
    <h3>{book.title}</h3>
    <p>{book.author}</p>

    {role === "admin" && (
  <>
    <button onClick={() => handleEditBook(book)}>
      Edit
    </button>

    <button onClick={() => handleDeleteBook(book._id)}>
      Delete
    </button>
  </>
)}

    <hr />
  </div>
))}
    </div>
  );
}

export default Books;