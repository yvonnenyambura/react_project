import React, { useEffect, useState } from "react";
import BookItem from "./BookItem";

function BookList() {
  const [myBooks, setMyBooks] = useState([]); // Books added permanently
  const [searchResults, setSearchResults] = useState([]); // API search results
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [newBook, setNewBook] = useState({ title: "", author: "" });

  // 🔹 Fetch from Google Books API
  useEffect(() => {
    const fetchBooks = async () => {
      if (!query) return;
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes?q=${query}`
        );
        const data = await res.json();

        if (data.items) {
          const formatted = data.items.map((item) => ({
            id: item.id,
            title: item.volumeInfo.title,
            author: item.volumeInfo.authors
              ? item.volumeInfo.authors.join(", ")
              : "Unknown Author",
          }));
          setSearchResults(formatted);
        } else {
          setSearchResults([]);
        }
      } catch (err) {
        console.error("Error fetching books:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [query]);

  // 🔹 Add book from manual form
  const handleAddBook = () => {
    if (!newBook.title.trim()) return;
    const bookToAdd = {
      id: Date.now(),
      title: newBook.title,
      author: newBook.author || "Unknown Author",
    };
    setMyBooks([bookToAdd, ...myBooks]);
    setNewBook({ title: "", author: "" });
  };

  // 🔹 Add book from API search results
  const handleAddAPIBook = (book) => {
    // Avoid duplicates
    if (!myBooks.some((b) => b.id === book.id)) {
      setMyBooks([book, ...myBooks]);
    }
    // Clear search results and query after adding
    setSearchResults([]);
    setQuery("");
  };

  // 🔹 Remove book from My Books
  const handleRemoveBook = (id) => {
    setMyBooks(myBooks.filter((book) => book.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8">
        {/* Heading */}
        <h1 className="text-3xl font-extrabold mb-8 text-center text-blue-600"> My Book List</h1>

        {/* Search Bar */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Search for books..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Add Book Form */}
        <div className="flex gap-2 mb-8">
          <input
            type="text"
            placeholder="Book title"
            value={newBook.title}
            onChange={(e) =>
              setNewBook({ ...newBook, title: e.target.value })
            }
            className="border border-gray-300 p-3 rounded-lg w-1/2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="text"
            placeholder="Author"
            value={newBook.author}
            onChange={(e) =>
              setNewBook({ ...newBook, author: e.target.value })
            } className="border border-gray-300 p-3 rounded-lg w-1/2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <button
            onClick={handleAddBook} className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md transition"> + Add </button>
        </div>

        {/* My Books Section */}
        <h2 className="text-xl font-semibold mb-4">My Books</h2>
        {myBooks.length > 0 ? (
          <div className="space-y-4 mb-8">
            {myBooks.map((book) => (
              <BookItem key={book.id} book={book} onRemove={handleRemoveBook} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 mb-8">You haven't added any books yet.</p>
        )}

        {/* Search Results Section */}
        {searchResults.length > 0 && (
          <>
            <h2 className="text-xl font-semibold mb-4"> Search Results</h2>
            <div className="space-y-4">
              {searchResults.map((book) => (
                <div key={book.id} className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
                  <div>
                    <h3 className="font-semibold text-gray-800">{book.title}</h3>
                    <p className="text-sm text-gray-500">by {book.author}</p>
                  </div>
                  <button onClick={() => handleAddAPIBook(book)} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition"> + Add</button>
                </div>
              ))}
            </div>
          </>
        )}

        {loading && <p className="text-gray-500">Loading books...</p>}
        {!loading && query && searchResults.length === 0 && (
          <p className="text-gray-500">No books found.</p>
        )}
      </div>
    </div>
  );
}

export default BookList;
