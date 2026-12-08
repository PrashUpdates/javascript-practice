/*
Level 1 — Practice Question 3 (Operators & Conditionals)

Write a function called "evaluateOrder(amount, isMember, couponCode)" that takes three arguments and performs the following tasks:

1. Validate the amount:
   * If amount <= 0, print "Invalid amount" and stop further execution.

2. Calculate the discount percentage:
   * If couponCode === "SAVE20" and amount >= 1000, apply a 20% discount.
   * Otherwise, if isMember is true OR amount >= 500, apply a 10% discount.
   * Otherwise, apply a 0% discount.

3. Calculate the final payable amount:
   * Calculate the final amount using the formula:
     (amount - (amount * discount) / 100)
   * Print the final payable amount and the applied discount percentage.

Test Cases:

evaluateOrder(1200, false, "SAVE20");
evaluateOrder(600, true, "");
evaluateOrder(300, false, "SAVE20");
evaluateOrder(-50, true, "SAVE20");

*/


function evaluateOrder(amount, isMember, couponCode){

  let discount;

  if(amount <= 0){
    console.log("Invalid amount");
    return;
  }

  if(couponCode === "SAVE20" && amount >= 1000){
    discount = 20;
  }else if(isMember || amount >= 500){
    discount = 10;
  }else{
    discount = 0;
  }

  let finalPayable = (amount - (amount * discount) / 100);

  console.log("Final Payable: ", finalPayable);
  console.log("Applied Discount:",discount + "%");
}

evaluateOrder(1200, false, "SAVE20");
evaluateOrder(600, true, "");
evaluateOrder(300, false, "SAVE20");
evaluateOrder(-50, true, "SAVE20");