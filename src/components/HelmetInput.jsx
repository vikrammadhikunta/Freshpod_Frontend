import React, { useRef, useState } from "react";
import { Upload, Camera, RotateCcw, Check } from "lucide-react";
import Helmet from "../assets/Helmet.jpg";

const HelmetInput = () => {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleRetake = () => {
    setImage(null);
  };

  return (
     <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md mx-auto min-h-[420px] lg:min-h-[440px] flex flex-col">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900">
          Helmet Inspection
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Ready for <span className="font-medium text-gray-700">AI-Powered Inspection</span>
        </p>
      </div>

      <div className="relative flex-1 rounded-xl overflow-hidden bg-gray-100 mb-6">
        <img
            src={image || Helmet}
            alt="Helmet inspection"
            className="w-full h-full object-cover"
        />
      </div>


      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        className="hidden"
        onChange={handleFileChange}
      />

      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={cameraInputRef}
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="flex gap-3">
        {!image ? (
          <>
            <button
              onClick={() => fileInputRef.current.click()}
              className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-gray-50"
            >
              <Upload size={16} />
              Upload Image
            </button>

            <button
              onClick={() => cameraInputRef.current.click()}
              className="flex items-center justify-center border border-gray-300 rounded-lg px-4 py-2.5 hover:bg-gray-50"
            >
              <Camera size={16} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleRetake}
              className="flex items-center justify-center border border-gray-300 rounded-lg px-4 py-2.5 hover:bg-gray-50"
            >
              <RotateCcw size={16} />
            </button>

            <button
              className="flex-1 flex items-center justify-center gap-2 bg-[#192318] text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90"
            >
              <Check size={16} />
              Submit for Analysis
            </button>
          </>
        )}
      </div>
    </div>
  );
};


export default HelmetInput;
