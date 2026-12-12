/*
Level 1 — Practice Question 9 (Conditionals & Switch / Multi-Branch Logic)

Write a function called "getShippingFee(weightKg, isExpress)" that takes two arguments and calculates the shipping fee based on the following conditions:

1. Validate the weight:
   * If weightKg is not a valid positive number (typeof weightKg !== "number" || Number.isNaN(weightKg) || weightKg <= 0), print "Invalid weight" and stop execution using return.

2. Calculate the base shipping fee:
   * If weightKg <= 1, the base fee is 40.
   * If weightKg <= 5, the base fee is 80.
   * If weightKg > 5, the base fee is 150.

3. Apply express delivery:
   * If isExpress is true, add 50 to the base shipping fee.
   * Otherwise, keep the base fee unchanged.

4. Print the final shipping fee.

Test Cases:

getShippingFee(0.5, false);  // 40
getShippingFee(3, true);     // 130
getShippingFee(8, false);    // 150
getShippingFee(0, false);    // "Invalid weight"

*/

function getShippingFee(weightKg, isExpress) {

  if (typeof weightKg !== "number" || Number.isNaN(weightKg) || weightKg <= 0) {
    console.log("Invalid Weight");
    return;
  }

  let fee;

  if (weightKg <= 1) {
    fee = 40;
  } else if (weightKg <= 5) {
    fee = 80;
  } else if (weightKg > 5) {
    fee = 150;
  }

  if (isExpress) {
    fee += 50;
  }

  console.log("Shipping fee: ", fee)
}


getShippingFee(0.5, false)
getShippingFee(3, true)
getShippingFee(8, false)
getShippingFee(0, false)
