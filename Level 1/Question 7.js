/*
Level 1 — Practice Question 7 (Basic Number & Math Handling)

Write a function called "roundPrice(price, step)" that takes two arguments and rounds the price to the nearest multiple of step.

1. Validate the price:
   * If price is not a valid number (typeof price !== "number" or Number.isNaN(price)), print "Invalid price" and stop execution using return.

2. Validate the step:
   * If step is not a valid positive number (step <= 0 or an invalid number), print "Invalid step" and stop execution using return.

3. Round the price:
   * Use Math.round() to find the nearest multiple of step.
   * Divide price by step, round the result, and multiply it by step.
   * Print the final rounded price.

Test Cases:

roundPrice(143, 10);       // 140
roundPrice(146, 10);       // 150
roundPrice(27.4, 5);       // 25
roundPrice(NaN, 10);       // "Invalid price"
roundPrice(100, 0);        // "Invalid step"

*/

function roundPrice(price, step) {

  if (Number.isNaN(price) || typeof price !== "number") {
    console.log("Invalid price");
    return;
  }

  if (step <= 0 || Number.isNaN(step) || typeof step !== "number") {
    console.log("Invalid step");
    return;
  }

  let Result = Math.round((price / step)) * step;
  console.log("Result: ", Result);

}

roundPrice(143, 10)
roundPrice(146, 10)
roundPrice(27.4, 5)
roundPrice(NaN, 10)
roundPrice(100, 0)
