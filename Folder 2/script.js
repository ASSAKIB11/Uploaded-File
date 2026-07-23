const form = document.getElementById("studentForm");
const resetBtn = document.getElementById("reset");

const resultBox = document.querySelector(".result");
const title = document.querySelector("#title");

form.addEventListener("submit", (event)=>{

    event.preventDefault();

    console.log("Button Clicked :", event.target.id);

    let name = document.getElementById("name").value;
    let id = document.getElementById("id").value;

    let quiz = Number(document.getElementById("quiz").value);
    let mid = Number(document.getElementById("mid").value);
    let final = Number(document.getElementById("final").value);

    if(name=="" || id=="" || quiz=="" || mid=="" || final==""){

        alert("Please fill in all fields.");
        return;

    }

    if(quiz>20 || mid>30 || final>50 || quiz<0 || mid<0 || final<0){

        alert("Invalid Marks Entered.");
        return;

    }

    let total = quiz + mid + final;

    let grade="";
    let remark="";

    if(total>=80){

        grade="A+";
        remark="Excellent";

    }

    else if(total>=70){

        grade="A";
        remark="Very Good";

    }

    else if(total>=60){

        grade="B";
        remark="Good";

    }

    else if(total>=50){

        grade="C";
        remark="Average";

    }

    else if(total>=40){

        grade="D";
        remark="Needs Improvement";

    }

    else{

        grade="F";
        remark="Fail";

    }

    document.getElementById("resultName").innerHTML="<b>Name :</b> "+name;
    document.getElementById("resultID").innerHTML="<b>ID :</b> "+id;
    document.getElementById("resultTotal").innerHTML="<b>Total :</b> "+total;
    document.getElementById("resultGrade").innerHTML="<b>Grade :</b> "+grade;
    document.getElementById("resultRemark").innerHTML="<b>Remarks :</b> "+remark;

    const today = new Date();

    document.getElementById("resultTime").innerHTML="<b>Date & Time :</b> "+today.toLocaleString();

    resultBox.style.background="#d5f5e3";
    resultBox.style.border="2px solid green";
    resultBox.style.fontSize="20px";

    title.style.color="green";

});

resetBtn.addEventListener("click",(event)=>{

    console.log("Button Clicked :",event.target.id);

    document.getElementById("studentForm").reset();

    document.getElementById("resultName").innerHTML="";
    document.getElementById("resultID").innerHTML="";
    document.getElementById("resultTotal").innerHTML="";
    document.getElementById("resultGrade").innerHTML="";
    document.getElementById("resultRemark").innerHTML="";
    document.getElementById("resultTime").innerHTML="";

    resultBox.style.background="#ecf0f1";
    resultBox.style.border="none";
    resultBox.style.fontSize="16px";

    title.style.color="#2c3e50";

});