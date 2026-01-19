import React from "react";
import {
  RiBrushFill,
  RiCloudWindyFill,
  RiHealthBookFill,
  RiBuildingFill,
} from "react-icons/ri";

const CleaningParameters = ({
  SurfaceCleaning = 82,
  DustLevel = 71,
  HygieneCondition = 85,
  StructuralSafety = 74,
}) => {
  const parameters = [
    {
      label: "Surface Cleanliness",
      value: SurfaceCleaning,
      icon: <RiBrushFill className="text-xl text-blue-600" />,
      improvement: "+27% improved",
    },
    {
      label: "Dust Level",
      value: DustLevel,
      icon: <RiCloudWindyFill className="text-xl text-amber-600" />,
      improvement: "+23% improved",
    },
    {
      label: "Hygiene Condition",
      value: HygieneCondition,
      icon: <RiHealthBookFill className="text-xl text-emerald-600" />,
      improvement: "+27% improved",
    },
    {
      label: "Structural Safety",
      value: StructuralSafety,
      icon: <RiBuildingFill className="text-xl text-purple-600" />,
      improvement: "+12% improved",
    },
  ];

  // Color function for progress bars
  const getProgressBarColor = (value, label) => {
    if (label === "Dust Level") {
      // Dust Level - lower is better, so inverse logic
      return value >= 70 ? "bg-red-500" : value >= 50 ? "bg-yellow-500" : "bg-green-500";
    }
    return value >= 80 ? "bg-green-600" : value >= 60 ? "bg-yellow-500" : "bg-red-500";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-6xl mx-30">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Cleaning Parameters
      </h2>
      
      {/* Grid container for 2x2 layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {parameters.map((param, index) => (
          <div key={index} className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  {param.icon}
                </div>
                <div className="flex flex-col">
                  <h3 className="font-medium text-gray-900 text-sm">
                    {param.label}
                  </h3>
                  <span className="text-xs text-green-600 font-medium mt-1">
                    {param.improvement}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-gray-900 block">
                  {param.value}%
                </span>
              </div>
            </div>

            {/* Progress Bar with Scale */}
            <div className="mt-4">
              <div className="w-full h-2.5 bg-white rounded-full overflow-hidden relative shadow-inner">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${getProgressBarColor(
                    param.value,
                    param.label
                  )}`}
                  style={{ width: `${param.value}%` }}
                />
                {/* Progress markers */}
                <div className="absolute left-1/4 top-0 w-px h-3 -mt-0.5 bg-gray-300"></div>
                <div className="absolute left-1/2 top-0 w-px h-3 -mt-0.5 bg-gray-300"></div>
                <div className="absolute left-3/4 top-0 w-px h-3 -mt-0.5 bg-gray-300"></div>
              </div>
              
              {/* Scale labels - Responsive */}
              <div className="flex justify-between text-xs text-gray-500 mt-1 px-0.5">
                <span className="text-[10px] sm:text-xs">0%</span>
                <span className="text-[10px] sm:text-xs">25%</span>
                <span className="text-[10px] sm:text-xs">50%</span>
                <span className="text-[10px] sm:text-xs">75%</span>
                <span className="text-[10px] sm:text-xs">100%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Legend - Responsive */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-600 rounded"></div>
            <span className="text-xs sm:text-sm">Excellent</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span className="text-xs sm:text-sm">Good</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span className="text-xs sm:text-sm">Needs Attention</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CleaningParameters;