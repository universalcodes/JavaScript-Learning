console.log(`This is Symbol Database`);

let objA = 
{
    nameA:"Yogesh",
    agee: 45,
    genderMale:true,
    weight: 6.7,
    nameInitial:'Y',
    genderMaleA:true,


}
       let a =      objA.nameA = 'Yogesh Kamra'

console.log(objA);
 
let symbolA = Symbol('A');
console.log(symbolA);

let createSymbolB = Symbol(23343);
console.log(createSymbolB);


let createSymbolC = Symbol('Yogesh Kamra');
console.log(createSymbolC);


let createSymbolD = Symbol(true);
console.log(createSymbolD);

let createSymbolEE = Symbol(true);
console.log(createSymbolEE);

console.log('Check Symbol Value Differnce');

console.log(createSymbolD==createSymbolEE);



console.log('As Symbol use as Objects');


let objANew = {
    nameA: "Yogesh"
};

let symbolAsObj = Symbol('nameA')

objANew[symbolAsObj] = 'Yogesh';

console.log(objANew);

