console.log('Example 1');

let a = [4,6,78, 'Yogesh', true, 'Y', 343.56 ]  // -- fix Size, Index Base 
console.log(a);
console.log(a[7]);

console.log('Example 2 - This is not Object this is only Block');

{
      console.log('This is Only Block ');
      
}
console.log('Example 3');


({
        //"studentName" : Ruchita  // Compile Time Error as key doesnt have any datatype

      studentName:'Ruchita',  // leftside KV
      nameInitial : 'R',
      //age = 45,  // key value always pair as :
        age :45,
      genderFemale: true,
      height: 5.6,
      mobile:454656556

         //   console.log('This is my Object')   // Compile Time Error as only key value enteredc
            
})
console.log({

    studentName: 'Ruchita',
    nameInitial: 'R',
    age: 45,
    genderFemale: true,
    height: 5.6,
    mobile: 454656556

});




console.log('Example 4 Duplicate Keys');

const studentObj = 
                        {

      

                              studentName:'Ruchita',  // leftside KV
                              nameInitial : 'R',
                              age :45,
                              genderFemale: true,
                              height: 5.6,
                              mobile:454656556,
                              studentName:'Ruchita',  // No Compile Time Error as Latest Value will Be printed if Key is Same
                              studentName:'Yogesh',   // No Compile Time Error as Latest Value will Be printed if Key is Same***                                    
                              studentName:'Deepshikha'  
                        }

 
console.log(studentObj);  
console.log('print height');
console.log(studentObj.height);  




console.log('Example 5 Mulitiple Object Key Overriding');


const studentObjA = 
                        (

                        {
                              studentName:'Ruchita',  // leftside KV
                              nameInitial : 'R',
                              age1 :45,
                              genderFemale: true,
                              height: 5.6,
                              mobile:454656555
                        
                        },
                        {
                              studentName:'Ruchita Chitora',  // leftside KV
                              nameInitial : 'R',
                              age :56,
                              genderFemale: true,
                              height2: 5.61,
                              mobile:3456789890

                        },
                    {
                              studentName:'Ruchita Yadav',  // leftside KV
                              nameInitial : 'R',
                              age :56,
                              genderFemale: true,
                              height: 5.61,
                              mobile1:3456789890

                        }                        
                  )
console.log(studentObjA);
console.log(studentObjA.studentName);


console.log('Nested Example 6');

const nestedObj =

{
      

            name:'Yogesh',

            skills:
            {
                  programming: "SDET",
                  exp:12

            }, 
            address:
            {
                  city:'Hyd',
                  pincode:233411,
                  YearWorking: 5,
                  companyOne: 'Optum', 
                  YearWorking: 3,
                  companyOne: 'Genpact', 
                  YearWorking: 7
            }




}


console.log(nestedObj);
console.log(nestedObj.address);
console.log(nestedObj.address.pincode);


console.log('Example 7 Add Key Outside the Objects outside');

const testObj = 
            {
                        nameObj :'Ruchita',
                        mobileNumber:2435545656,
                        city:'Bhadurgurd',
                        creditCard:56565606556

            }
            console.log(testObj);
                  
            testObj.officeName = 'MNC'

            console.log(testObj);

console.log('Example 8 Update Key ');

            testObj.officeName = 'Voutek'
            console.log(testObj);

            console.log('Example 8 Update Key ');

            testObj.officeName = 'Voutek'
            console.log(testObj);

            console.log('Example 9 Delete Key ');

            delete testObj.creditCard
                        console.log(testObj);


console.log('Example 9 Objects with Arrays ');

const testObjA = 
            {
                        nameObj :'Ruchita',
                        mobileNumber:2435545656,
                        city:'Bhadurgurd',
                        creditCard:56565606556, 

                        Electronics:[
                           //   elect1:  "Washing Machine"  // Invalid LOC
                      "Washing Machine", 45000, 56.7, 'W', true, 3456787978979
                            ]


            }
console.log(testObjA);
console.log(testObjA.Electronics);
console.log(testObjA.Electronics[4]);
console.log(testObjA.Electronics[0]);
// console.log(testObjA.creditCard.Electronics[1]);  // Invalid

console.log(testObjA.Electronics.length);
 testObjA.Electronics.push('Green');


console.log(testObjA);

 testObjA.Electronics.pop();

console.log(testObjA);

 testObjA.Electronics.pop(45000);

console.log(testObjA);

 testObjA.Electronics.unshift("Details")
console.log(testObjA.Electronics);

 testObjA.Electronics.shift();
console.log(testObjA.Electronics);

console.log(testObjA);


console.log(testObjA.Electronics[8]);



console.log('Example 10 Destructing Object');
const employee = {
    nameA: 'Yogesh',
    ageA: 35,
    companyA: 'JPMC'
};

let { nameA, ageA, companyA } = employee;

console.log(nameA);
console.log(ageA);
console.log(companyA);











