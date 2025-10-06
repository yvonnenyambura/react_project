import React from "react";

function BookItem({ book, onRemove }) {
  return (
    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
      <div>
        <h2 className="font-semibold text-lg text-gray-800">{book.title}</h2>
        <p className="text-sm text-gray-500">by {book.author}</p>
      </div>
      <button
        onClick={() => onRemove(book.id)}
        className="text-red-500 hover:text-red-700 transition font-bold text-xl"
      >
        Remove
      </button>
    </div>
  );
}

export default BookItem;
