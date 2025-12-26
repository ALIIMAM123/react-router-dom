import React, { useEffect } from "react";

const FormModal = ({ openForm, handleClose }) => {
  // ✅ Prevent background scroll when modal is open
  useEffect(() => {
    if (openForm) {
      document.body.style.overflow = "hidden"; // disable scroll
    } else {
      document.body.style.overflow = "auto"; // re-enable scroll
    }
    return () => (document.body.style.overflow = "auto");
  }, [openForm]);

  if (!openForm) return null;

  return (
    // ✅ Backdrop overlay with backdrop blur
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[999] animate-fadeIn"
      onClick={handleClose} // closes modal if user clicks outside
    >
      {/* ✅ Modal box */}
      <div
        className="bg-white text-gray-800 rounded-2xl shadow-2xl w-[90%] max-w-lg p-6 relative animate-fadeIn"
        onClick={(e) => e.stopPropagation()} // prevent closing on modal click
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 text-2xl font-bold"
        >
          &times;
        </button>

        {/* Header */}
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Add Product
        </h2>

        {/* Form */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Product Name
            </label>
            <input
              type="text"
              placeholder="Enter product name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Price
            </label>
            <input
              type="number"
              placeholder="Enter price"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormModal;
