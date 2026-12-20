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

      
                              //"studentName" : Ruchita  // Compile Time Error as key doesnt have any datatype

                              studentName:'Ruchita',  // leftside KV
                              nameInitial : 'R',
                              //age = 45,  // key value always pair as :
                              age :45,
                              genderFemale: true,
                              height: 5.6,
                              mobile:454656556,
                              studentName:'Ruchita',  // No Compile Time Error as Latest Value will Be printed if Key is Same
                              studentName:'Yogesh',   // No Compile Time Error as Latest Value will Be printed if Key is Same

                              //   console.log('This is my Object')   // Compile Time Error as only key value enteredc
                                    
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

            studentOne : 'Ruchita',
            Address :"Pune",
            
            skills:
            {
            
                  programming : "java"            
            }, 
            
            experiranceCompany:
            {
                  companyOne: 'Genpact', 
                  YearWorking: 3,
                  companyTwo: 'Accenture', 
                  YearWorking: 5,
                   companyOne: 'Optum', 
                  YearWorking: 3,
                   companyOne: 'Genpact', 
                  YearWorking: 7

            }

            

}


console.log(nestedObj);


