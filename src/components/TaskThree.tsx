"use client";

import { useState } from "react";
import { citizens, Citizen } from "@/data/citizens";
import { updateAges, countByAimag, oldestByAimag, groupByFirstName } from "@/utils/citizensQueries";

export default function TaskThree() {
  const [data, setData] = useState<Citizen[]>(citizens);
  const [output, setOutput] = useState<any>(null);

  const handleUpdateAges = () => {
    const updated = updateAges();
    setData(updated);
    setOutput(updated);
  };

  const handleCountAimag = () => {
    setOutput(countByAimag());
  };

  const handleOldest = () => {
    setOutput(oldestByAimag());
  };

  const handleGroupByName = () => {
    setOutput(groupByFirstName());
  };

  return (
    <div className="p-6 space-y-6 bg-white rounded-2xl max-w-4xl">
      <h2 className="text-xl font-bold text-gray-800">Даалгавар №3 Иргэдийн нэгдсэн хүснэгт</h2>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100 text-black">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Нэр</th>
              <th className="border p-2">Овог</th>
              <th className="border p-2">Регистр No</th>
              <th className="border p-2">Нас</th>
              <th className="border p-2">Аймаг</th>
            </tr>
          </thead>
          <tbody>
            {data.map((c) => (
              <tr key={c.id} className="text-center text-black">
                <td className="border p-2">{c.id}</td>
                <td className="border p-2">{c.firstName}</td>
                <td className="border p-2">{c.lastName}</td>
                <td className="border p-2">{c.registerNo}</td>
                <td className="border p-2">{c.age ?? "-"}</td>
                <td className="border p-2">{c.aimagName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BUTTONS */}
      <div className="flex gap-4 flex-wrap">
        <button
          onClick={handleUpdateAges}
          className="px-4 py-2 bg-blue-600 text-black rounded-md"
        >
        Бүх иргэдийн насыг тооцоолох
        </button>

        <button
          onClick={handleCountAimag}
          className="px-4 py-2 bg-green-600 text-black rounded-md"
        >
        Аймаг бүрийн иргэдийг тоолох
        </button>

        <button
          onClick={handleOldest}
          className="px-4 py-2 bg-purple-600 text-black rounded-md"
        >
        Аймаг тус бүрийн хамгийн ахмад иргэнийг олох
        </button>

        <button
          onClick={handleGroupByName}
          className="px-4 py-2 bg-orange-600 text-black rounded-md"
        >
        Ижил нэртэй хүмүүсийг нэгтгэх
        </button>

        <button
          onClick={() => setOutput(null)}
          className="px-4 py-2 border border-gray-600 text-black rounded-md"
        > 🗑️
        </button>
      </div>

     {/* Хариуг гаргах хэсэг */}
      {output && (
        <div className="border p-4 rounded-md bg-gray-50 text-black">
          <h2 className="text-lg font-semibold mb-2">Үр дүн:</h2>
          <pre className="text-sm overflow-auto">
            {JSON.stringify(output, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
