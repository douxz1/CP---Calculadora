const result = document.getElementById("result");

function digit(value) {
  const operators = ["+", "-", "x", "/"];
  const current = result.value;
  const lastChar = current.slice(-1);

  if (current === "nule" && operators.includes(value)) {
    return;
  }

  if (operators.includes(lastChar) && operators.includes(value)) {
    result.value = current.slice(0, -1) + value;
    return;
  }

  result.value += value;
}

function folder() {
  const current = result.value;
  const parts = current.split(/[+\-x/]/);
  const lastPart = parts[parts.length - 1];

  if (!lastPart.includes(".")) {
    if (current === "" || /[+\-x/]$/.test(current)) {
      result.value += "0.";
    } else {
      result.value += ".";
    }
  }
}

function clearAll() {
  result.value = "";
}

function equals() {
  if (result.value === "") return;

  let expression = result.value.replace(/x/g, "*");

  if (/[*\/+\-]$/.test(expression)) {
    expression = expression.slice(0, -1);
  }

  try {
    const calculation = eval(expression);
    result.value = calculation;
  } catch {
    result.value = "Erro";
  }
}
document.addEventListener("keydown", (event) => {
  const key = event.key;

 
  if (key >= "0" && key <= "9") {
    digit(key);
  }

  
  if (key === "+" || key === "-" || key === "/") {
    digit(key);
  }
  if (key === "*") {
    digit("x"); 
  }


  if (key === "." || key === ",") {
    folder();
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    equals();
  }

  if (key === "Escape" || key === "Delete") {
    clearAll();
  }
  
  if (key === "Backspace") {
    result.value = result.value.slice(0, -1);
  }
});