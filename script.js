function calculate(operation) {
  let firstNum = parseFloat(document.getElementById("num1").value);
  let secondNum = parseFloat(document.getElementById("num2").value);


if(isNaN(firstNum) || isNaN(secondNum)) {
  document.getElementById("result").innerText = "Please enter valid numbers";
  return;
}

let result;

if(operation === "add"){
  result = firstNum + secondNum;
}
else if (operation === "subtract"){
  result = firstNum - secondNum
}
else if(operation === "multiply"){
  result = firstNum * secondNum;
}
else if (operation === "divide"){
  if(secondNum === 0){
    document.getElementById("result").innerText = "cannot divide by zero!";
    return;
  }
  result = firstNum / secondNum;
}

document.getElementById("result").innerText = "Result: " + result;
}