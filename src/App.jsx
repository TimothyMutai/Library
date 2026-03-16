import { useState } from "react";
import "./App.css";

function Library() {
  const [index, setIndex] = useState(0);
  const [myLibrary, setMyLibrary] = useState([]);
  const [book, setBook] = useState({ title: "", author: "", year: "" });
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setBook({ ...book, [e.target.name]: e.target.value });
    e.preventDefault();
  }

  function handleAddBook() {
    setShowForm(true);
  }

  function handleSaveBook() {
    if (!book.title || !book.author || !book.year) {
      setError("All fields are required");
      return;
    }
    setError("");
    setMyLibrary([...myLibrary, book]);
    setBook({ title: "", author: "", year: "" });
    setShowForm(false);

  }

  function handleDelete(i) {
    const updateLibrary = [...myLibrary];
    updateLibrary.splice(i, 1);
    setMyLibrary(updateLibrary);
    setIndex(0);
   
  }

  return (
    <div className="App">
      <h1>My Library</h1>

      <button onClick={handleAddBook} className="add_book">
        Add Book
      </button>

      {showForm && (
        <div>
          {error && <p>{error}</p>}
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={book.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={book.author}
            onChange={handleChange}
            required
            
          />

          <input
            type="text"
            name="year"
            placeholder="Year"
            value={book.year}
            onChange={handleChange}
            required
          />

          <button onClick={handleSaveBook}>Save</button>
        </div>
      )}

      <div className="library_card">
        {myLibrary.map((book, i) => (
          <div key={i}>
            <h2>Book {i + 1}</h2>
            <p>{myLibrary[index].title}</p>
            <p>{book.author}</p>
            <p>{book.year}</p>

            <button onClick={() => handleDelete(i)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Library;