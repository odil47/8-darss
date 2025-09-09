// let sonlar = [1,2,3,4,5,6,7,8,9,10];

// for (let i = 0; i <= 9; i++) {
//     // console.log(sonlar[i]);
     
    
// }

// console.log('------------------------');
// let k = 0 ;
// sonlar.forEach( (son) => {
//     if (son % 2 === 0) {
        
//         k+=son
        
//     }
    
    
    
// });
// console.log(k);


let shahar = ['non' , 'banan' , 'mashina' , 'asal' , 'olma' , 'aziza' , 'gul']

let nHarfli = []
let nHarfsiz = []
shahar.forEach((tShahar) => {
    if(tShahar.includes('n')){
        nHarfli.push(tShahar)
    }
    else{
        nHarfsiz.push(tShahar)
    }
    
} )

console.log(nHarfli);
console.log(nHarfsiz);




// 

// let students = [
//     {   
//         name: 'John',
//         age: 12,
//     },

//     {   name: 'Jane',
//         age: 14,
//     },

//     {   
//         name: 'Aziz',
//         age: 16,
//     },
// ];

// students.forEach((student) => {
//     if (student.age > 12) {
//         console.log(student.name);
        
//     }
// })
