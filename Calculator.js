let outbox=document.getElementById("OUTPUTBOX");

let SIdiv = document.getElementById("SIBOX");
let BMIdiv = document.getElementById("BMIBOX");
let CALdiv = document.getElementById("CALOBOX");

//For SI Calculator
let principal = document.getElementById("principal");
let rate = document.getElementById("rate");
let time = document.getElementById("time");
let outputSI = document.getElementById("outputSI");

//for BMI calculator
let outputBMI = document.getElementById("outputBMI");
let height = document.getElementById("height");
let weight = document.getElementById("weight");

//for Calories Calculator
let age=document.getElementById("age");
let activity=document.getElementById("activity");
let calheight=document.getElementById("CALheight");
let calweight=document.getElementById("CALweight");
let outputCAL = document.getElementById("outputCAL");

function showSI() {
    BMIdiv.style.display = "none";
    CALdiv.style.display = "none";
    SIdiv.style.display = "block";
    outputSI.innerHTML = "";
    hideOutputBox();
}
function showBMI() {
    SIdiv.style.display = "none";
    BMIdiv.style.display = "block";
    CALdiv.style.display = "none";
    outputBMI.innerHTML = "";
    hideOutputBox();
}

function showCALO() {
    SIdiv.style.display = "none";
    BMIdiv.style.display = "none";
    CALdiv.style.display = "block";
    outputCAL.innerHTML = "";
    hideOutputBox();
}


function calculateSI() {


    let p = Number(principal.value);
    let r = Number(rate.value);
    let t = Number(time.value);
    let result;

    if (p <= 0 || r <= 0 || t <= 0) {
        alert("please enter valid input");
        return;

    }
    result = (p * r * t) / 100;
    outputSI.innerText = "Principal Amount is : " + p + " Rs\n Rate is : " + r + " % \n Time is : " + t + " Year\n Simple Intereset is : " + result + " Rs";
showOutputBox();

    principal.value = "";
    rate.value = "";
    time.value = "";
}



function calculateBMI() {

    let h = Number(height.value);
    let w = Number(weight.value);
    let weightStatus;
    let bmi;

    h=h/100;
    if (h <= 0 || w <= 0) {
        alert("please enter valid input");
        return;
    }
    else{
    bmi = (w / (h ** 2));
    }

    if (bmi < 18.5) {
        weightStatus = "Underweight";
    }
    else if (bmi >= 18.5 && bmi < 24.9) {
        weightStatus = "Normal weight";
    }
    else if (bmi >= 25 && bmi < 29.9) {
        weightStatus = "Overweight";
    }
    else {
        weightStatus = "Obesity";
    }

    
    outputBMI.innerHTML = "Height is : " + h + " meter <br> Weight is : " + w + " kg <br> BMI is : " + bmi.toFixed(2) + "<br> Weight Status is : " + weightStatus;
    height.value = "";
    weight.value = "";
    showOutputBox();
}

function calculateCALO(){
    let a=Number(age.value);
    let gender=document.querySelector('input[name="gender"]:checked');
    let h=Number(calheight.value);
    let w=Number(calweight.value);
    let act=Number(activity.value);
    let cal;
    let bmr;

    if(a<=0 || h<=0 || w<=0){
        alert("please enter valid input");
        return;
    }
    if(gender==null){
        alert("please select");
        return;
    }
     if (isNaN(act) || act <= 0) {
        alert("Please select activity level");
        return;
    }

    if(gender.value === "male"){
        bmr= 10*w + 6.25*h - 5*a + 5;
         
    }
    if(gender.value === "female")
    {
        bmr= 10*w + 6.25*h - 5*a -161;
        
        
    }
   
          cal = bmr * act;

    outputCAL.innerHTML="Age is :" +a+ "year" + "<br>gender is :"+gender.value + "<br>height is :" + h +"cm"+ "<br>weight is :" + w+ "kg" + "<br>calories need to maintain your current weight is : "+cal.toFixed(2)+"kcal/day";
    showOutputBox();
    age.value="";
    calheight.value="";
    calweight.value="";

}


function showOutputBox() {
    outbox.classList.add("show");   // slide in
    
}

function hideOutputBox() {
    outbox.classList.remove("show"); // slide out
    outputSI.innerHTML="";
    outputBMI.innerHTML="";
    outputCAL.innerHTML="";


}



