import React from 'react';
import useDept from '../../../hooks/useDept';

function Overview() {
  const { loading, deptData } = useDept();

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-400 dark:text-gray-500">
        ...loading
      </div>
    );
  }

  const overviewText = deptData?.overview || "";

  // Split logic
  let visionText = "";
  let missionText = "";

  if (overviewText.includes("Vision:") && overviewText.includes("Mission:")) {
    const parts = overviewText.split("Mission:");
    visionText = parts[0].replace("Vision:", "").trim();
    missionText = parts[1].trim();
  } else {
    visionText = overviewText;
  }

  return (
    <section className="bg-[#1c1f3b] text-gray-100 rounded-xl shadow-lg p-6 space-y-6">
      
      {/* Vision */}
      <div>
        <h2 className="text-2xl font-semibold border-b border-gray-600 pb-3">
          Vision
        </h2>
        <p className="text-gray-300 leading-relaxed mt-2">
          {visionText}
        </p>
      </div>

      {/* Mission */}
      {missionText && (
        <div>
          <h2 className="text-2xl font-semibold border-b border-gray-600 pb-3">
            Mission
          </h2>
          <ul className="list-disc pl-5 text-gray-300 space-y-2 mt-2">
            {missionText
              .split("•")
              .filter(item => item.trim() !== "")
              .map((item, index) => (
                <li key={index}>{item.trim()}</li>
              ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default Overview;
