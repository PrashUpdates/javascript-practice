/*
Level 1 — Practice Question 1 (Variables, Conditionals & Loops)

Write a function called "analyzeNumbers(arr)" that takes an array of numbers and performs the following tasks:

* Use a "for" loop to iterate through each number in the array.
* Check each number and print whether it is Even or Odd.
* If the number is "0", print Zero instead of Even or Odd.
* At the end, print the total count of Even numbers and Odd numbers separately.

Example Input:
[0, 3, 8, 15, 22]
*/

let arr = [0,3,8,15,22];

function analyzeNumbers(nums){
  let evenCount = 0;
  let oddCount = 0;
  for(let i = 0; i<arr.length; i++){
    if(arr[i] === 0){
      console.log("Zero");
    }else if(arr[i] % 2 === 0){
      console.log("Even");
      evenCount++;
    }else if(arr[i] % 2 !== 0){
      console.log("Odd");
      oddCount++;
    }
  }
  console.log("Even Number Count: ",evenCount);
  console.log("Odd Number Count: ",oddCount);
}

analyzeNumbers(arr);


  


