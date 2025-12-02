export interface Citizen {
    id: number;
    firstName: string;
    lastName: string;
    registerNo: string;
    age: number | null;
    aimagName: string;
  }
  
  export const citizens: Citizen[] = [
    { id: 1, firstName: 'test1', lastName: 'testLastName1', registerNo: 'AA88062213', age: null, aimagName: 'Архангай' },
    { id: 2, firstName: 'test2', lastName: 'testLastName2', registerNo: 'AA89062213', age: null, aimagName: 'Архангай' },
    { id: 3, firstName: 'test3', lastName: 'testLastName3', registerNo: 'AA87062213', age: null, aimagName: 'Архангай' },
    { id: 4, firstName: 'test4', lastName: 'testLastName4', registerNo: 'AA85062213', age: null, aimagName: 'Төв' },
    { id: 5, firstName: 'test5', lastName: 'testLastName5', registerNo: 'AA84062213', age: null, aimagName: 'Төв' },
    { id: 6, firstName: 'test6', lastName: 'testLastName6', registerNo: 'AA98062213', age: null, aimagName: 'Төв' },
    { id: 7, firstName: 'test7', lastName: 'testLastName7', registerNo: 'AA90062213', age: null, aimagName: 'Өмнөговь' },
    { id: 8, firstName: 'test8', lastName: 'testLastName8', registerNo: 'AA91062213', age: null, aimagName: 'Өмнөговь' },
    { id: 9, firstName: 'test9', lastName: 'testLastName9', registerNo: 'AA71062213', age: null, aimagName: 'Өмнөговь' },
    { id: 10, firstName: 'test1', lastName: 'test1LastName0', registerNo: 'AA62062213', age: null, aimagName: 'Увс' },
    { id: 11, firstName: 'test1', lastName: 'test1LastName1', registerNo: 'AA63062213', age: null, aimagName: 'Увс' },
    { id: 12, firstName: 'test1', lastName: 'test1LastName2', registerNo: 'AA50062213', age: null, aimagName: 'Увс' },
    { id: 13, firstName: 'test2', lastName: 'test1LastName3', registerNo: 'AA99062213', age: null, aimagName: 'Баян-Өлгий' },
    { id: 14, firstName: 'test3', lastName: 'test1LastName4', registerNo: 'AA83062213', age: null, aimagName: 'Баян-Өлгий' },
    { id: 15, firstName: 'test4', lastName: 'test1LastName5', registerNo: 'AA93062213', age: null, aimagName: 'Баян-Өлгий' },
  ];
  