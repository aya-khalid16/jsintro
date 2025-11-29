// var x=5; //number
// var w =4.7; //number
// var y = "Ahmed"; //string
// var z ="6"; //string
// var t=true; //boolean
// var f =false; //boolean
// console.log(typeof x);
//array
// var names = ["ahmed",'ali',"mahmoud","mohamed",3.2,true];
// console.log(typeof names)
// console.log(names[2]);
// console.log(names[30
// ]);

//array
/*var person ={
    firstName : "ali",
    lastName : "zaki",
    color : "black"
}
console.log(person["firstName"]); //barket notation
console.log(person.color); //dot notation
*/

//undefined
/*var x
console.log(x);
*/

//null
/*var x =null;
console.log(x);
*/

// not defind
// console.log(x);

//function ===> block of statement

/*function getData (){
    console.log(123);
    console.log(567);
    console.log(89103);
    
}*/
// getData(); //calling function
// function getData(fname,color){
//     console.log("my name is " +fname + "and my favColor is"+color);
    
// }
// getData("ahmed","yellow");
/*function getData(){
 var x=10;
 var y=5;
 var z =x+y;
return z;
}
var w =getData()+10;
console.log(w);
*/

// var x =prompt("what is the price")
// var x = true;
// if(x<20){
//     alert("cheap")
// }else if(x==20){
//     alert("cool")
// }
// else if(x>20){
// alert("expensive")
// }else if(isNaN(x)){
//     alert("not a number")
// }
// function convertDollar(){
//     var dollar=document.getElementById("dollar").value;
//     var result = document.getElementById("result");

//     if(dollar=""){
//         result.innerHTML="Enter Data";
//     return false;    
//     }else if(isNaN(dollar)){
//         result.innerHTML="Enter Number Not Taxt";
//         return false;
//     }else if(dollar<0){
//         result.innerHTML="Enter positive Number";
//         return false;
//     }else if(dollar==0){
//         result.innerHTML="Enter Number rather than a zero";
//         return false;
//     }else{
//         result.innerHTML= dollar*55 + "Egyption pounds";
//         return false;
//     }
// }
function convertDollar(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
    if(dollar=""){
        result.innerHTML="Enter Data"
        return false;
    }else if(dollar<0){
result.innerHTML="Enter positive Number";
return false
    }else if(isNaN(dollar)){
        result.innerHTML="Enter Number Not a Text"
        return false
    }else if(dollar==0){
        result.innerHTML="enter a number not a zero"
        return false
    }else{
        result.innerHTML= dollar * 55 +"Egyption pounds"
        return false
    }
}

