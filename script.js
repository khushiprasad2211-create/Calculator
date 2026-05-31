let display = document.getElementById("display");

// Add values
function appendValue(value){

    display.value += value;
}

// Clear display
function clearDisplay(){

    display.value = "";
}

// Delete last value
function deleteLast(){

    display.value = display.value.slice(0,-1);
}

// Calculate Result
function calculateResult(){

    try{

        let expression = display.value;

        // Scientific Functions

        expression = expression.replace(/sin\(/g,
        "Math.sin(Math.PI/180*");

        expression = expression.replace(/cos\(/g,
        "Math.cos(Math.PI/180*");

        expression = expression.replace(/tan\(/g,
        "Math.tan(Math.PI/180*");

        expression = expression.replace(/cosec\(/g,
        "(1/Math.sin(Math.PI/180*");

        expression = expression.replace(/sec\(/g,
        "(1/Math.cos(Math.PI/180*");

        expression = expression.replace(/cot\(/g,
        "(1/Math.tan(Math.PI/180*");

        expression = expression.replace(/log\(/g,
        "Math.log10(");

        expression = expression.replace(/√\(/g,
        "Math.sqrt(");

        display.value = eval(expression);

    }

    catch(error){

        display.value = "Error";
    }
}