// DOM Elements
let form = document.getElementById("bmiForm");
let result = document.getElementById("result");

// Event Listener
form.addEventListener("submit", function(event){

    event.preventDefault();

    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    // Convert height from cm to meter
    height = height / 100;

    // BMI Formula
    let bmi = weight / (height * height);

    bmi = bmi.toFixed(2);

    let category;

    // BMI Categories
    if(bmi < 18.5){
        category = "Underweight";
    }
    else if(bmi >= 18.5 && bmi < 25){
        category = "Normal Weight";
    }
    else if(bmi >= 25 && bmi < 30){
        category = "Overweight";
    }
    else{
        category = "Obese";
    }

    // Display Result
    result.innerHTML = `
        Your BMI is ${bmi}<br>
        Category: ${category}
    `;
});

// Reset Function
function resetBMI(){

    document.getElementById("height").value = "";
    document.getElementById("weight").value = "";
    result.innerHTML = "";

}