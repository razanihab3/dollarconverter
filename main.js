

// document.getElementById('demo').innerHTML = "Hello from Js code"

// document.getElementById('demo').style.textAlign="center";

// document.getElementById('demo').style.background="rgb(255,0,0)";

// 1-console.log(z);

// 2-alert(z);

// 3-document.getElementById('demo').innerHTML = z;

// 4-document.writeln(z);

// var x =5; //number

// var y =4.2; //number

// var z ="razan"; //string

// var w ="5";  //string

// var r ="@" //string

// var t = true; //boolean

// var f = false; //boolean

// console.log(typeof r);

// var names = ["razan" ,"ahmed" , "khaled" , "gehad" , "hanan",5 ,true];

// console.log(typeof names); //object
// console.log(names[10]); //undefined

// console.log("2"); //khaled

// var person ={
//     firstName : "rose",
//     lastname: "ehab",
//     isAdmin: true,
//     age : 30,
// }

// console.log(person.lastname); //dotnotation
// console.log(person["isAdmin"]); //braketnotation
// console.log(person);

// var x = null;
// console.log(typeof x);

// if condition 

// var x = [35];

// if(x>20){
//     alert("expensive");
// }
// else if (x==20){
//     alert("cool");
// }
// else if (x<20){
//     alert("cheep");
// }
// else{
//     alert("Not A Number");
// }

//============================================
//============================================


// function  >>> block of statment 


// function getData (fname="rose",color="pink") {
//     var x = "my name is" + fname;
//     var y = "my color is" + color;
//     var z = x+y;

//     return z;
// }

// var w = getData("rose","pink") + "And Hi"; 

// console.log(w);



function convertValue(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if(dollar==""){
        result.innerHTML = "Enter Value";
        return false;
    }else if(isNaN(dollar)){
        result.innerHTML = "Enter Number Not Text";
        return false;
    }else if(dollar<0){
        result.innerHTML = "Enter Positive Number";
        return false;
    }else if(dollar==0){
        result.innerHTML = "Enter Number Rather Than";
        return false;
    }else{
        result.innerHTML = dollar *60 + "Egyptian Pound";
        return false;
    }
}




