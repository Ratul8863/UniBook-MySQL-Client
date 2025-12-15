import React from 'react';
import useDept from '../../../../hooks/useDept';

function Admission() {
  const { loading, deptData } = useDept();

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-400 dark:text-gray-500">
        ...loading
      </div>
    );
  }

  const admissionText = deptData?.admission || 'No admission information available.';

  return (
    <section className="bg-[#1c1f3b] text-gray-100 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold border-b border-gray-600 pb-3 mb-4">
        Admission Information
      </h2>

      <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
        {admissionText}
      </div>
    </section>
  );
}

export default Admission;
