import { citizens, Citizen } from "@/data/citizens";

// registerNo → нас гаргаж тооцоолох функц
export function calculateAge(registerNo: string): number {
  const year = parseInt("19" + registerNo.substring(2, 4)); 
  const currentYear = new Date().getFullYear();
  return currentYear - year;
}

// 2. Бүх иргэдийн насыг тооцоолон, шинэчлэх
export function updateAges(): Citizen[] {
  return citizens.map((citizen) => ({
    ...citizen,
    age: calculateAge(citizen.registerNo),
  }));
}

// 3. Аймаг бүрийн иргэдийн тоо
export function countByAimag() {
  return citizens.reduce((acc, citizen) => {
    acc[citizen.aimagName] = (acc[citizen.aimagName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

// 4. Аймаг бүрийн хамгийн ахмад иргэн
export function oldestByAimag() {
  const withAge = updateAges();

  const result: Record<string, Citizen> = {};

  withAge.forEach((citizen) => {
    if (!result[citizen.aimagName] || citizen.age! > result[citizen.aimagName].age!) {
      result[citizen.aimagName] = citizen;
    }
  });

  return result;
}

// 5. Ижил нэртэй хүмүүсийн тоо ба жагсаалт
export function groupByFirstName() {
    const map: Record<
      string,
      {
        Ижил_нэртэй_иргэдийн_тоо: number;
        Иргэд: Citizen[];
      }
    > = {};
  
    citizens.forEach((citizen) => {
      if (!map[citizen.firstName]) {
        map[citizen.firstName] = {  Ижил_нэртэй_иргэдийн_тоо: 0, Иргэд: [] };
      }
  
      map[citizen.firstName].Иргэд.push(citizen);
      map[citizen.firstName]. Ижил_нэртэй_иргэдийн_тоо++;
    });
  
    return map;
  }
  
