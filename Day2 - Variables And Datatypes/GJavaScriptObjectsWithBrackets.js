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

 console.log(studentObj['mobile']);  // no use of dot use only Brackets
 


 console.log('Example 5 Use Variable as Obj Key Using Brackets');

const studentObjA = 
                        {

      

                              studentName:'Ruchita',  // leftside KV
                              nameInitial : 'R',
                              age :45,
                              genderFemale: true,
                              height: 5.6,
                              mobile:454656556,
                              studentName:'Ruchita',  // No Compile Time Error as Latest Value will Be printed if Key is Same
                              studentName:'Yogesh',   // No Compile Time Error as Latest Value will Be printed if Key is Same***                                    
                              studentName:'Deepshikha',  
                              city: 'Hyderabad',
                             Electronics:[
                           //   elect1:  "Washing Machine"  // Invalid LOC
                      "Washing Machine", 45000, 56.7, 'W', true, 3456787978979
                            ]

                        }

console.log(studentObjA);
console.log(studentObjA.city);
console.log(studentObjA.height);



console.log('Example as Bracket Usage');

console.log(studentObjA['nameInitial']);

let nameInitialAssign = 'genderFemale'
console.log(studentObjA.nameInitialAssign); // Undefined
console.log(studentObjA[nameInitialAssign]);



let arrAssign = 'Electronics'
console.log(studentObjA[arrAssign]);



let arrAssignA = 'Electronics[0]'
console.log(studentObjA[arrAssignA]);



console.log('Example: Space in Object Keys');

const studentObjANew = { 
            studentNameOnly:'Ruchita',
            female:'true',
            mobileNo:45656566456,
            'first nameA' : 'Ruchita Chitora',
             'This is Final Student' : true,
             'TeleComm User' : 'Jio'

};

console.log(studentObjANew);
// console.log(studentObjANew.first nameA);  // Syntax Errror
console.log(studentObjANew['TeleComm User']);
console.log(studentObjANew['This is Final Student']);



