import React, { useState } from "react";
import Navigation from "./Components/Navigation";
import Note from "./Components/Note";
import CreateNote from "./Components/CreateNotes";

const App = () => {
  const [createModal, setCreateModal] = useState(false);
  const [notesData, setNotesData] = useState([]);

  return (
    <div className="h-screen flex p-8 gap-5 relative">
      
      <div className="w-[20%] p-4 rounded-xl bg-gray-100 flex flex-col justify-between border-2 border-gray-400">
        <Navigation notesData={notesData} />

        <button
          onClick={() => setCreateModal(true)}
          className="w-full bg-blue-700 text-white py-2 rounded-xl"
        >
          Create Note
        </button>
      </div>

    
      <div className="w-[80%] p-4 rounded-xl bg-gray-100 border-2 border-gray-400 overflow-y-auto">
        <Note notesData={notesData} setNotesData={setNotesData} />
      </div>

      {createModal && (
        <>
          <div
            onClick={() => setCreateModal(false)}
            className="absolute top-0 left-0 w-full h-full bg-black/30"
          ></div>

          <CreateNote
            setNotesData={setNotesData}
            setCreateModal={setCreateModal}
          />
        </>
      )}
    </div>
  );
};

export default App;
