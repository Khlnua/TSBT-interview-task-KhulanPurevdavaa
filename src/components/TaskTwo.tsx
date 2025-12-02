"use client";
import { useState } from 'react';

interface Department {
  id: number;
  parentId: number | null;
  name: string;
}

const departments: Department[] = [
  { id: 1, parentId: null, name: 'A1' },
  { id: 2, parentId: null, name: 'B1' },
  { id: 3, parentId: null, name: 'C1' },
  { id: 4, parentId: 1, name: 'A1.1' },
  { id: 5, parentId: 1, name: 'A1.2' },
  { id: 6, parentId: 2, name: 'B1.1' },
  { id: 10, parentId: 4, name: 'A1.1.1' },
  { id: 11, parentId: 4, name: 'A1.1.2' }
];

function findAllParents(id: number, depts: Department[]): Department[] {
  const dept = depts.find(d => d.id === id);
  
  if (!dept || dept.parentId === null) {
    return [];
  }
  
  const parent = depts.find(d => d.id === dept.parentId);
  
  if (!parent) {
    return [];
  }
  
  return [parent, ...findAllParents(parent.id, depts)];
}

export default function TaskTwo() {
  const [inputId, setInputId] = useState<string>('');
  const [parents, setParents] = useState<Department[]>([]);
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);
  const [error, setError] = useState<string>('');

  const handleSearch = () => {
    const id = parseInt(inputId);
    
    if (isNaN(id)) {
      setError('Хүчинтэй ID оруулна уу');
      setParents([]);
      setSelectedDept(null);
      return;
    }

    const dept = departments.find(d => d.id === id);
    
    if (!dept) {
      setError('Хэлтэс олдсонгүй');
      setParents([]);
      setSelectedDept(null);
      return;
    }

    setError('');
    setSelectedDept(dept);
    const result = findAllParents(id, departments);
    setParents(result);
  };

  return (
    <div>
      <div className="max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-xl font-bold text-gray-800">Даалгавар №2 :  Хэлтэс нэгжийн эцэг хэлтэс олгогч</h2>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Хэлтэс нэгжийн ID оруулах:
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                value={inputId}
                onChange={(e) => setInputId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Жишээ: 11"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-black"
              />
              <button
                onClick={handleSearch}
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Хайх
              </button>
            </div>
            {error && (
              <p className="mt-2 text-red-600 text-sm">{error}</p>
            )}
          </div>

          {selectedDept && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-600 mb-1">Сонгосон хэлтэс:</p>
              <p className="text-lg font-semibold text-blue-900">
                {selectedDept.name} (ID: {selectedDept.id})
              </p>
            </div>
          )}

          {parents.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Эцэг хэлтэсүүд:
              </h2>
              <div className="space-y-3">
                {parents.map((parent, index) => (
                  <div
                    key={parent.id}
                    className="flex items-center gap-4 p-4 from-indigo-50 to-blue-50 rounded-lg border border-indigo-200 hover:shadow-md transition-shadow"
                  >
                    <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 text-lg">
                        {parent.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        ID: {parent.id} | Parent ID: {parent.parentId || 'null'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedDept && parents.length === 0 && !error && (
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-yellow-800">
                Энэ хэлтэс нь эцэг хэлтэсгүй (дээд түвшний хэлтэс)
              </p>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Бүх хэлтэсийн жагсаалт:
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {departments.map(dept => (
                <button
                  key={dept.id}
                  onClick={() => {
                    setInputId(dept.id.toString());
                    setError('');
                  }}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-left transition-colors"
                >
                  <span className="font-medium text-black">{dept.name}</span>
                  <span className="text-black ml-1">(ID: {dept.id})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}