import React from "react";

const TodaysBus = () => {
  // Sample bus schedule data
  const busSchedule = [
    { busNo: "Bus 101", route: "Campus → City Center", departure: "7:30 AM", arrival: "8:15 AM" },
    { busNo: "Bus 102", route: "Campus → East Gate", departure: "8:00 AM", arrival: "8:45 AM" },
    { busNo: "Bus 103", route: "Campus → North Gate", departure: "8:30 AM", arrival: "9:15 AM" },
    { busNo: "Bus 104", route: "Campus → West Gate", departure: "9:00 AM", arrival: "9:45 AM" },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-center">Today's Bus Schedule</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Bus No</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Route</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Departure</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Arrival</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {busSchedule.map((bus, index) => (
              <tr key={index} className="hover:bg-gray-100 transition duration-200">
                <td className="px-6 py-3">{bus.busNo}</td>
                <td className="px-6 py-3">{bus.route}</td>
                <td className="px-6 py-3">{bus.departure}</td>
                <td className="px-6 py-3">{bus.arrival}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodaysBus;