const display = document.querySelector("#display");
const message = document.querySelector("#message");

// Calculator state:
// a is the first number, b is the second number, and operation is +, -, *, or /.
let a = "";
let b = "";
let operation = "";
let resultShown = false;

const calculationErrors = {
  DIVIDE_BY_ZERO: "DIVIDE_BY_ZERO"
};

const calculationErrorMessages = {
  [calculationErrors.DIVIDE_BY_ZERO]: "Cannot divide by zero."
};

const operations = {
  "+": (left, right) => ({ value: left + right }),
  "-": (left, right) => ({ value: left - right }),
  "*": (left, right) => ({ value: left * right }),
  "/": (left, right) => {
    if (right === 0) {
      return { error: calculationErrors.DIVIDE_BY_ZERO };
    }

    return { value: left / right };
  }
};

// ---------- Display helpers ----------

function activeVariable() {
  return operation ? "b" : "a";
}

function currentExpression() {
  if (!operation) {
    return a || "0";
  }

  return `${a} ${operation} ${b}`;
}

function render(error = "") {
  display.value = currentExpression();
  message.textContent = error;
}

// ---------- Input validation ----------

function isNumberDigit(value) {
  return /^[0-9]$/.test(value);
}

function stopEvent(event) {
  if (event.preventDefault) {
    event.preventDefault();
  }
}

function canAddNegativeSign(value) {
  return value === "";
}

// ---------- Calculator actions ----------

function addDigit(value) {
  const target = activeVariable();
  const currentValue = target === "a" ? a : b;

  if (value === "-") {
    if (!canAddNegativeSign(currentValue)) {
      render("A negative sign can only go at the start of a number.");
      return;
    }

    if (target === "a") {
      a = "-";
    } else {
      b = "-";
    }

    render();
    return;
  }

  if (!isNumberDigit(value)) {
    render("Only digits 0 through 9 and a negative sign are allowed.");
    return;
  }

  if (resultShown && target === "a") {
    clearCalculator();
  }

  if (target === "a") {
    a += value;
  } else {
    b += value;
  }

  render();
}

function setOperation(value) {
  // The first number must be complete before an operation is allowed.
  if (!a || a === "-") {
    render("Enter the first number before choosing an operation.");
    return;
  }

  if (operation && b && b !== "-") {
    calculate();
    a = display.value;
    b = "";
  }

  operation = value;
  resultShown = false;
  render();
}

function calculate() {
  // Both numbers must be complete before equals can produce a result.
  if (!a || a === "-" || !operation || !b || b === "-") {
    render("Enter two complete numbers and an operation first.");
    return;
  }

  const left = Number(a);
  const right = Number(b);
  const result = operations[operation](left, right);

  if (result.error) {
    render(calculationErrorMessages[result.error]);
    return;
  }

  a = String(result.value);
  b = "";
  operation = "";
  resultShown = true;
  render();
}

function clearCalculator() {
  a = "";
  b = "";
  operation = "";
  resultShown = false;
  render();
}

// ---------- Button and keyboard events ----------

document.querySelector(".keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.dataset.digit) {
    addDigit(button.dataset.digit);
  } else if (button.dataset.operation) {
    setOperation(button.dataset.operation);
  } else if (button.dataset.action === "equals") {
    calculate();
  } else if (button.dataset.action === "clear") {
    clearCalculator();
  }
});

document.addEventListener("keydown", (event) => {
  // Number keys always fill the active variable: a before operation, b after.
  if (isNumberDigit(event.key)) {
    stopEvent(event);
    addDigit(event.key);
    return;
  }

  if (event.key === "-") {
    stopEvent(event);

    // A minus key can start a negative number or act as subtraction.
    if (!operation && !a) {
      addDigit(event.key);
    } else if (!operation) {
      setOperation(event.key);
    } else if (b === "") {
      addDigit(event.key);
    } else {
      setOperation(event.key);
    }
    return;
  }

  if (["+", "*", "/"].includes(event.key)) {
    stopEvent(event);
    setOperation(event.key);
    return;
  }

  if (event.key === "Enter" || event.key === "=") {
    stopEvent(event);
    calculate();
    return;
  }

  if (event.key === "Backspace" || event.key.toLowerCase() === "c") {
    stopEvent(event);
    clearCalculator();
    return;
  }

  // When typing directly in the field, block unsupported printable characters.
  if (event.target === display && event.key.length === 1) {
    stopEvent(event);
  }
});

display.addEventListener("paste", (event) => {
  stopEvent(event);
  render("Use the number, operation, and equals keys one at a time.");
});

render();
