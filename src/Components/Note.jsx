import React from "react";

const Note = ({ notesData, setNotesData }) => {
  const handleRemove = (indexToRemove) => {
    setNotesData((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    );
  };

  if (notesData.length === 0) {
    return (
      <h1 className="text-2xl font-bold">
        Description :
      </h1>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold mb-2">
        Description :
      </h1>

      {notesData.map((note, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-xl border flex justify-between items-start"
        >
          <div>
            <h2 className="text-lg font-semibold">
              {note.noteName}
            </h2>
            <p className="text-gray-600 mt-1">
              {note.description}
            </p>
          </div>

          <button
            onClick={() => handleRemove(index)}
            className="bg-red-500 text-white px-3 py-1 rounded-md text-sm"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Note;
