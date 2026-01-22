import React, { useState } from "react";

const CreateNote = ({ setNotesData, setActiveNote, setCreateModal }) => {
  const [formData, setFormData] = useState({
    noteName: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

 const handleFormSubmit = (e) => {
  e.preventDefault();

  setNotesData((prev) => [...prev, formData]);

  setCreateModal(false);
  setFormData({ noteName: "", description: "" });
};


return (
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
    <form
  onSubmit={handleFormSubmit}
  className="bg-gray-100 w-85 rounded-xl p-6 flex flex-col gap-6"
>
  
  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-gray-800">
      Note
    </label>
    <input
      name="noteName"
      value={formData.noteName}
      onChange={handleChange}
      placeholder=""
      className="bg-gray-200 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-indigo-500"
      required
    />
  </div>

 
  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-gray-800">
      Note Description
    </label>
    <textarea
      name="description"
      value={formData.description}
      onChange={handleChange}
      placeholder=""
      className="bg-gray-200 border border-gray-300 rounded-md px-3 py-2 h-[110px] resize-none outline-none focus:ring-1 focus:ring-indigo-500"
      required
    ></textarea>
  </div>

  <button
    type="submit"
    className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md font-medium"
  >
    Create Note
  </button>
  </form>
</div>
  );
};

export default CreateNote;
