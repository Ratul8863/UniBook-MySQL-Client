import React from 'react';
import useDept from '../../../../hooks/useDept';

function BSc() {
  const { loading, deptData } = useDept();

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-400 dark:text-gray-500">
        ...loading
      </div>
    );
  }

  const bscProgram = deptData?.bsc_program || '';

  // Split sections
  const [durationSection, summaryCareerSection] = bscProgram.split('Programme Summary:');
  const [summary, career] = summaryCareerSection
    ? summaryCareerSection.split('Career Opportunities:')
    : ['', ''];

  return (
    <section className="bg-[#1c1f3b] text-gray-100 rounded-xl shadow-lg p-6 space-y-4">
      <h2 className="text-2xl font-semibold border-b border-gray-600 pb-3">
        B.Sc. in {deptData.department_name}
      </h2>

      {/* Duration / Credits / Semesters / Availability */}
      {durationSection && (
        <pre className="whitespace-pre-wrap text-gray-300">{durationSection.trim()}</pre>
      )}

      {/* Programme Summary */}
      {summary && (
        <div>
          <h3 className="text-lg font-semibold mt-4 text-gray-100">Programme Summary:</h3>
          <p className="whitespace-pre-wrap text-gray-300">{summary.trim()}</p>
        </div>
      )}

      {/* Career Opportunities */}
      {career && (
        <div>
          <h3 className="text-lg font-semibold mt-4 text-gray-100">Career Opportunities:</h3>
          <p className="whitespace-pre-wrap text-gray-300">{career.trim()}</p>
        </div>
      )}
    </section>
  );
}

export default BSc;
