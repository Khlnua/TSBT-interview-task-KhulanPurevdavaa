"use client";
import { useState } from "react";

export default function TaskOne() {
  const [registerNumber, setRd] = useState("");
  const [age, setAge] = useState<number | null>(null);
  const [lived, setLived] = useState<{ years: number; months: number; days: number } | null>(null);
  const [error, setError] = useState("");

  function validateRD(value: string): { valid: boolean; error: string } {
    if (!/^[A-Za-z]{2}[0-9]{8}$/.test(value)) {
      return { 
        valid: false, 
        error: "РД формат буруу байна! Формат: 2 үсэг + 8 тоо. Жишээ: AB99011512" 
      };
    }

    const year = parseInt(value.substring(2, 4));
    const month = parseInt(value.substring(4, 6));
    const day = parseInt(value.substring(6, 8));

    // Төрсөн сар утга шалгах
    if (month === 0 || (month > 12 && month < 21) || month > 32) {
      return { 
        valid: false, 
        error: "Сарын утга буруу байна! 2000-с өмнө төрсөн: 01-12, 2000-с хойш төрсөн: 21-32" 
      };
    }

    const actualMonth = month >= 21 ? month - 20 : month
    const fullYear = month >= 21 ? 2000 + year : 1900 + year;

    if (actualMonth < 1 || actualMonth > 12) {
      return { 
        valid: false, 
        error: `Сарын утга буруу байна! Кодлогдсон сар: ${actualMonth}` 
      };
    }

    // Өндөр жил мөн эсэхийг шалгах
    const isLeapYear = fullYear % 4 === 0;

    // Сарын хамгийн сүүлийн өдрийг шалгах
    const daysInMonth: { [key: number]: number } = {
      1: 31,   
      2: isLeapYear ? 29 : 28, 
      3: 31,   
      4: 30,   
      5: 31,  
      6: 30,   
      7: 31,   
      8: 31,   
      9: 30,   
      10: 31,  
      11: 30,  
      12: 31   
    };

    const maxDay = daysInMonth[actualMonth];

    // Төрсөн өдрөө зөв оруулсан эсэхийг шалгах
    if (day < 1 || day > maxDay) {
      const monthNames = [
        "", "1-р сар", "2-р сар", "3-р сар", "4-р сар", "5-р сар", "6-р сар",
        "7-р сар", "8-р сар", "9-р сар", "10-р сар", "11-р сар", "12-р сар"
      ];
      
      if (actualMonth === 2 && !isLeapYear && day === 29) {
        return { 
          valid: false, 
          error: `${fullYear} он 366 хоногтой өндөр жил биш тул 2-р сар 28 хоногтой.` 
        };
      }
      
      return { 
        valid: false, 
        error: `Өдрийн утга буруу! ${monthNames[actualMonth]} (${fullYear}) ${maxDay} хоногтой. Таны оруулсан: ${day}` 
      };
    }

    // Ирээдүйн он сар оруулсан эсэхийг шалгах
    const birthDate = new Date(fullYear, actualMonth - 1, day);
    const today = new Date();
    
    if (birthDate > today) {
      return { 
        valid: false, 
        error: "Төрсөн огноо ирээдүйд байж болохгүй!" 
      };
    }

    // 1900 оноос хойш төрсөн байвал тооцоолно.
    const minYear = 1900;
    if (fullYear < minYear) {
      return { 
        valid: false, 
        error: `Төрсөн он ${minYear}-с өмнө байж болохгүй!` 
      };
    }

    return { valid: true, error: "" };
  }

  function getBirthDateFromRD(registerNumber: string): Date {
    const year = parseInt(registerNumber.substring(2, 4));
    let month = parseInt(registerNumber.substring(4, 6));
    const day = parseInt(registerNumber.substring(6, 8));

    const actualMonth = month >= 21 ? month - 20 : month;
    const fullYear = month >= 21 ? 2000 + year : 1900 + year;

    return new Date(fullYear, actualMonth - 1, day);
  }

  function getAgeFromRD(registerNumber: string): number {
    const birthDate = getBirthDateFromRD(registerNumber);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  function getLivedTimeFromRD(registerNumber: string) {
    const birthDate = getBirthDateFromRD(registerNumber);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const daysInPrevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      days += daysInPrevMonth;
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    return { years, months, days };
  }

  const handleAgeCheck = () => {
    setError("");
    setAge(null);
    setLived(null);

    const validation = validateRD(registerNumber);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    const result = getAgeFromRD(registerNumber);
    setAge(result);
  };

  const handleLivedCheck = () => {
    setError("");
    setAge(null);
    setLived(null);

    const validation = validateRD(registerNumber);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    const livedResult = getLivedTimeFromRD(registerNumber);
    setLived(livedResult);
  };

  return (
    <div className="p-6 flex flex-col gap-4 bg-white rounded-lg max-w-4xl">
      <h2 className="text-xl font-bold text-gray-800">Даалгавар №1</h2>
      
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">
          Регистрийн дугаар
        </label>
        <input
          type="text"
          value={registerNumber}
          maxLength={10}
          onChange={(e) => {
            setRd(e.target.value.toUpperCase());
            setError("");
            setAge(null);
            setLived(null);
          }}
          placeholder="AB97022145"
          className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
        <p className="text-xs text-black"> Жишээ: AB97022145</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-300 text-red-700 p-3 rounded text-sm">
          ⚠️ {error}
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={handleAgeCheck}
          className="flex-1 bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition-colors font-medium"
        >
          Нас тооцох
        </button>

        <button
          onClick={handleLivedCheck}
          className="flex-1 bg-green-600 text-white p-3 rounded hover:bg-green-700 transition-colors font-medium"
        >
          Амьдарсан хугацаа
        </button>
      </div>

      {age !== null && (
        <div className="bg-blue-50 border border-blue-300 p-4 rounded">
          <div className="text-2xl font-bold text-blue-800">
            {age} настай
          </div>
          <div className="text-sm text-blue-600 mt-1">
            Төрсөн огноо: {getBirthDateFromRD(registerNumber).toLocaleDateString('mn-MN')}
          </div>
        </div>
      )}

      {lived && (
        <div className="bg-green-50 border border-green-300 p-4 rounded">
          <div className="text-lg font-bold text-green-800">
            {lived.years} жил {lived.months} сар {lived.days} өдөр
          </div>
          <div className="text-sm text-green-600 mt-1">
            Төрсөн огноо: {getBirthDateFromRD(registerNumber).toLocaleDateString('mn-MN')}
          </div>
        </div>
      )}
    </div>
  );
}