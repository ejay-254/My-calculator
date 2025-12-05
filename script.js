console.log("Javascript is running")
let history = [];
function addTohistory(num1, num2, operator, result) {
    history.push({
    num1: num1,
    num2: num2,
    operator: operator,
    result: result
    });  
    
}

function add(num1, num2) {
    const result = num1 + num2;
    addTohistory(num1, num2, "+", result);
    return result;
}

function subtract(num1, num2) {
    const result = num1 - num2;
    addTohistory(num1, num2, "-", result);
    return result;
}

function multiply(num1, num2) {
    const result = num1 * num2;
    addTohistory(num1, num2, "*", result);
    return result;
}

function divide(num1, num2) {
    if(num2 ===0) {
    console.log("cant divide by zero");
    return null;
}
const result = num1 / num2;
addTohistory(num1, num2, "/", result);
return result;
}

function showhistory() {
    if (history.length ===0) {
      console.log("No history yet");
    return;
}

console.log("===history===");
history.forEach((record, index) => {
    console.log(
    `${index + 1}. ${record.num1} ${record.operator} ${record.num2} = ${record.result}`
    );
 });
}

add(6,8);
subtract(3,4);
multiply(9,3);
divide(3,4);

showhistory();
