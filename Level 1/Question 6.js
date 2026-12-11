/*
Level 1 — Practice Question 6 (Basic String Handling & Conditionals)

Write a function called "validateUsername(name)" that takes a username as an argument and performs the following tasks:

1. Validate the input:
   * If name is not a string (typeof name !== "string"), print "Invalid input" and stop further execution using return.

2. Remove extra spaces:
   * Remove leading and trailing spaces from the username using .trim().
   * Store the trimmed string and check its length.

3. Validate the username length:
   * If the trimmed string length is < 4, print "Too short".
   * If the trimmed string length is > 12, print "Too long".
   * Otherwise, print "Valid username" and also print the trimmed username.

Test Cases:

validateUsername("  dev_user  ");
validateUsername("ab");
validateUsername("super_long_username_123");
validateUsername(12345);

*/

function validateUsername(name) {
  if (typeof name !== "string") {
    console.log("Invalid Username");
    return;
  }

  const trimmedName = name.trim();

  if (trimmedName.length < 4) {
    console.log("Too Short");
  } else if (trimmedName.length > 12) {
    console.log("Too Long");
  } else {
    console.log("Valid Username");
    console.log("Trimmed Username:", trimmedName);
  }
}

validateUsername("    dev_user     ");
validateUsername("ab");
validateUsername("super_long_username_123");
validateUsername(12345);
