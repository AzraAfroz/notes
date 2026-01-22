import React from "react";

const Navigation = ({ notesData, activeNote, setActiveNote }) => {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Notes : </h1>

      

      <div className="flex flex-col gap-2 overflow-y-auto">
        {notesData.map((note, index) => (
          <div
            key={index}
            onClick={() => setActiveNote(note)}
            className={`cursor-pointer px-3 py-2 rounded-lg
              ${
                activeNote === note
                  ? "bg-blue-600 text-white"
                  : "bg-white hover:bg-gray-200"
              }`}
          >
            <h3 className="font-semibold truncate">
              {note.noteName}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Navigation;
