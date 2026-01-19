import React from "react";
import HelmetInput from "../components/HelmetInput.jsx";
import CleaningScore from "../components/CleaningScore.jsx";
import CleaningParameters from "../components/CleaningParameters.jsx";
import ReminderSection from "../components/ReminderSection.jsx";
const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">
          Dashboard
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Your helmet hygiene overview powered by AI
        </p>
      </div>

     <div className="grid  grid-cols-2  place-items-stretch">
    <HelmetInput />
    <CleaningScore />
  </div>


<br />
<br />
      <CleaningParameters />

      <ReminderSection />

    </div>
  );
};

export default HomePage;
