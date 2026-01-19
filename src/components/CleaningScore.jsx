import React from "react";

const CleaningScore = ({ score = 59 }) => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  const isGood = score >= 60;
  const color = isGood ? "#16a34a" : "#facc15";
  const statusText = isGood ? "Good" : "Cleaning Required";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md min-h-[420px] lg:min-h-[440px] flex flex-col">
      {/* Header */}
      <div className="text-center mb-2">
        <h3 className="text-lg font-semibold text-gray-900">
          Overall Cleanliness
        </h3>
        <p className="text-xs text-gray-400 mt-1">
          AI-based hygiene analysis
        </p>
      </div>

      {/* Center Content */}
      <div className="flex-1 flex flex-col items-center justify-evenly">
        {/* Circular Score */}
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#e5e7eb"
              strokeWidth="10"
              fill="none"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke={color}
              strokeWidth="10"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - progress}
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-900">
              {score}
            </span>
            <span className="text-xs text-gray-500"> / 100</span>
          </div>
        </div>

        {/* Status */}
        <div className="text-center">
          <p
            className={`text-lg font-medium ${
              isGood ? "text-green-600" : "text-yellow-600"
            }`}
          >
            {statusText}
          </p>
          <p className="text-sm text-gray-500 mt-1 max-w-xs">
            {isGood
              ? "Helmet hygiene is satisfactory"
              : "Please schedule cleaning"}
          </p>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-gray-200 my-2" />

        {/* Extra Info */}
        <div className="flex justify-between w-full text-sm text-gray-500">
          <span>Last checked</span>
          <span className="font-medium text-gray-700">
            Today
          </span>
        </div>

        
      </div>
    </div>
  );
};

export default CleaningScore;
