import React from 'react';
import useDept from '../../../../hooks/useDept';

function MessageFromHead() {
  const { loading, deptData } = useDept();

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-400 dark:text-gray-500">
        ...loading
      </div>
    );
  }

  const message = deptData?.message_from_head || '';

  return (
    <section className="bg-[#1c1f3b] text-gray-100 rounded-xl shadow-lg p-6 space-y-4">
      <h2 className="text-2xl font-semibold border-b border-gray-600 pb-3">
        Message from Head
      </h2>

      <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
        {message}
      </div>
    </section>
  );
}

export default MessageFromHead;
