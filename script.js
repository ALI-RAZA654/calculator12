// Select the input field
const display = document.querySelector("input");

// Select all buttons
const buttons = document.querySelectorAll("button");

// Loop through all buttons and add click event
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "AC") {
      // Clear the display
      display.value = "";
    } else if (value === "Del") {
      // Delete last character
      display.value = display.value.slice(0, -1);
    } else if (value === "=") {
      // Evaluate the expression safely
      try {
        // Use eval carefully (for learning/demo purpose)
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } else {
      // Append the button value to display
      display.value += value;
    }
  });
});
