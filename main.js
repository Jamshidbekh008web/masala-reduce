// 2. Massivdagi bir xil so’zlar sonini hosil qiluvchi obyekt
// yarating. (reduce)
// Input: const animals = ['dog', 'chicken', 'cat', 'dog',
// 'chicken', 'chicken', 'rabbit'];
// Output: {
// dog: 2,
// chicken: 3,
// cat: 1,
// rabbit: 1
// }

// const animals = ['dog', 'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit'];

// const result = animals.reduce((acc, animal) => {
//     acc[animal] = (acc[animal] || 0) + 1;
//     return acc;
// }, {});

// console.log(result);

// ==============================================================================================================================================================================

// 4. Massivdagi musbat sonlar yig’indisini hisoblang. (filter va
// reduce)
// Input: [ 1, -4, 12, 0, -3, 29, -150]
// Output: 42
// 5. Satrdagi so’zlarning bosh harflarini oling. (split, map,
// join)
// Input: 'George Raymond Richard Martin'
// Output: 'GRRM'

// let name = 'George Raymond Richard Martin';

// let initials = name.split(' ').reduce((acc, word) => {
//     return acc + word[0];
// }, '');

// console.log(initials); 
// ============================================================================================================================================================================
// 8. N ta elementdan iborat massiv berilgan. Massiv elementlari
// orasidan bir xil qiymatga ega bo’lganlarini o’chiruvchi dastur
// tuzilsin. Faqat birinchi uchragani qoldirilsin. (reduce)

// const items = ['apple', 'banana', 'apple', 'orange', 'banana', 'kiwi'];

// const uniqueItems = items.reduce((acc, item) => {
//     if (!acc.includes(item)) {
//         acc.push(item);
//     }
//     return acc;
// }, []);

// console.log(uniqueItems); 

// =========================================================================================================================================================================
// 	12. Barcha products narxlari yig'indisi topilsin. (reduce)

// let products = [
//     { name: 'Apples', price: 15000 },
//     { name: 'Bananas', price: 20000 },
//     { name: 'Milk', price: 10000 },
//     { name: 'Bread', price: 5000 }
// ];

// let yigindi= products.reduce((acc, product) => {
//     return acc + product.price;
// }, 0);

// console.log(yigindi);
	// =========================================================================================================================================================================
// 22. Quyidagi pupils massividagi barcha o'quvchilarni
// protcentlarining o'rtacha qiymatini toping. (reduce)
// let pupils = [
//     { name: "Elbek", percent: 95 },
//     { name: "Zafar", percent: 78 },
//     { name: "Aziz", percent: 82 },
//     { name: "Jasur", percent: 88 }
// ];

// let pars= pupils.reduce((acc, pupil, index, array) => {
//     acc += pupil.percent;
//     if (index === array.length - 1) {
//         return acc / array.length;
//     }
//     return acc;
// }, 0);

// console.log(pars); 
// =========================================================================================================================================================================

// 25. Necha kishi imtihondan o'tdi va necha kishi imtihonda o'ta
// olmadi shuni ham hisoblang. (reduce)
const pupils = [
{
name: "Elbek",
protcent: 95,
},
{
name: "Zafar",
protcent: 78,
},
{
name: "Aziz",
protcent: 83,
},
{
name: "Jasur",
protcent: 88,
},
{
name: "Bobur",
protcent: 66,
},
{
name: "Kamron",
protcent: 75,
},
];

const otganvs = pupils.reduce((acc, pupil) => {
  if (pupil.protcent >= 70) {
    acc.passed += 1;
  } else {
    acc.failed += 1;
  }
  return acc;
}, { passed: 0, failed: 0 });

console.log(otganvs);