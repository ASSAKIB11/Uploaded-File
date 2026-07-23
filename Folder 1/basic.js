//for(ini; condition; update){----}


// let sum=0;
// let n=5;
// for(let i=0;i<n;i++){
//     sum=sum+i;
// }
// console.log("Sum =", sum);

//ini---while(condition){----update}
//do{-----}while(condition);

// let str = "Hello";

// for(let i of str){
//     console.log("i=", i);
// }

//str.length(),str[0],str[1]....
//str.toUpperCase(), str.toLowerCase(),str.slice(2,4),str1.concat(str2),
//str.replaceAll("healasd","AB"),

// let arr = [12,13,14];
// console.log(arr[0]);

// let students = ["Name1","Name2","Name3","Name4"];

// for(let i=0;i<students.length; i++){
//     console.log(students[i]);
// }

//function functionName(perameter1,perameter2){----}

// function myFunction(msg){
//     console.log(msg);

// }

// myFunction("Hello");


// function sum(a,b){
//     s=a+b;
//     return s;
// }

// let val = sum(5,5);
// console.log(val);


// const arrSum = (a,b)=>{
//     console.log(a+b);
// }


//DOM

// console.dir(document);

// let header = document.getElementById("Heading");

// console.log(header);


// let fisrtEl = document.querySelector("p");
// console.dir(fisrtEl.tagName);



// let btn1 = document.querySelector("#btn1");

// btn1.onclick = ()=>{
//     console.log("Button clicked");
//     let a = 1;
//     a++;
//     console.log(a);
// }

// let btn1 = document.querySelector("#btn1");

// btn1.addEventListener("click", ()=>{
//     console.log("Button Clicked");
// })


let modeBtn = document.querySelector("#mode");
let currMode = "White";

modeBtn.addEventListener("click", ()=>{
    if(currMode === "White"){
        currMode = "Black";
        document.querySelector("body").style.backgroundColor="Black";
    }else{
        currMode="White";
        document.querySelector("body").style.backgroundColor="White";
    }
    console.log(currMode);
})



































// // function functionName(somePerameter){---}
// function myFunction(msg){
//     console.log(msg);

// }

// myFunction("Hello!");

// function sum(a,b){
//     s = a + b;
//     return s;
// }

// let val = sum(3,4);
// console.log(val);

// const arrsum = (a,b)=>{
//     console.log(a+b);

// };

//arrayName.forEach((val) =>{  statement })

// let header = document.getElementById('head');
// console.log(header);

// let fisrtEl = document.querySelector("p");
// console.dir(fisrtEl.tagName);


// let btn1 = document.querySelector("#btn1");

// btn1.onclick = ()=>{
//     console.log("Button was clicked");
//     let a = 1;
//     a++;
//     console.log(a);
// }

// btn1.addEventListener("click",()=>{
//     console.log("button clicked");
// })


// let modeBtn = document.querySelector("#mode");
// let currMode = "Light";

// modeBtn.addEventListener("click",()=>{
//     if(currMode === "Light"){
//         currMode="Dark";
//         document.querySelector("body").style.backgroundColor="Black";
        

//     }else{
//         currMode="Light";
//         document.querySelector("body").style.backgroundColor="White";

//     }
//     console.log(currMode);
// } )


