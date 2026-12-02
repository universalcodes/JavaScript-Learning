/*
Functions are very useful when the user wants to re-use the same code 
the Basic syntax of creating the function as follows
function userdefined()   // function is predefined keyword from JS 

*/


{
    console.log('This method has no name not even Arrow Function');
    
}
{
    console.log('This method has no name not even Arrow Function 2');

}

function firstFunction()  
{
    console.log('This is first Function');
    
}

function firstFunction()
{
    console.log('This is second Function');
    
}

function firstFunction()
{
    console.log('This is third Function');
    
}





firstFunction();   // --- overrides automatically whenever user creates the new function 

// function functionWithParameter(let name, let age)
// {
// console.log('this is Parameter Method', name);

// }


function functionWithParameter( name, age)
{
console.log('this is Parameter Method 1', name);
console.log('this is Parameter Method 2', age);



}


functionWithParameter();  // as no Parameter defined its returns undefined
functionWithParameter('Test');  // as only 1 Parameter defined its returns value and second parameter returns undefined
functionWithParameter('JS', 6)  // both parameter defined