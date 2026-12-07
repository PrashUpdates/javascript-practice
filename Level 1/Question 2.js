/*
Level 1 — Practice Question 2 (Type Coercion & Equality: == vs ===)

Write a function called "checkInput(val)" that takes a single value as an argument and performs the following checks:

* If "val" is strictly equal to "null" ("=== null"), print "Null value".
* If "val" is strictly equal to "undefined" ("=== undefined"), print "Undefined value".
* If the type of "val" is ""number"", check whether it is "NaN" using "Number.isNaN(val)".
  - If it is NaN, print "Not a valid number".
  - Otherwise, print "Valid number".
* For all other cases, print "Other type".

Test Cases:
checkInput(0);
checkInput("");
checkInput(null);
checkInput(undefined);
checkInput(NaN);
checkInput("42");
*/

function checkInput(val){
  if (typeof val === "number") {
    if (!Number.isNaN(val)) {
      console.log("Valid number")
    }else{
      console.log("Not a valid number")
    }
  }
  else if(val === null) {
    console.log("Null value");
  } else if(val === undefined) {
    console.log("Undefined value");
  } else if(Number.isNaN(val)) {
    console.log("Not a valid number")
  } else {
    console.log("Other type")
  }
}

checkInput(0);
checkInput("");
checkInput(null);
checkInput(undefined);
checkInput(NaN);
checkInput("42");