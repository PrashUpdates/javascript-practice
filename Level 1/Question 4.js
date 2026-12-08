/*
Level 1 — Practice Question 4 (Type Coercion & Truthy/Falsy)

Write a function called "formatUserLabel(username, role)" that takes two arguments and performs the following tasks:

1. Handle the username:
   * If username is falsy (e.g., "", null, undefined, 0, false, NaN), use "Guest" as the default value.

2. Handle the role:
   * If role is falsy or an empty string, use "member" as the default value.

3. Format the final output:
   * Print the final string in the following format:
     "<username> (<role>)"

   Examples:
   "Rohan (member)"
   "Guest (admin)"

Test Cases:

formatUserLabel("Aarav", "admin");
formatUserLabel("", "editor");
formatUserLabel(null, "");
formatUserLabel("Sneha", undefined);
formatUserLabel(0, false);
formatUserLabel(false, NaN);
formatUserLabel(NaN, 0);
formatUserLabel("Rahul", "developer");

*/

function formatUserLabel(username, role) {

  if (username === "" || username === null ||
    username === undefined || username === 0 ||
    username === false || Number.isNaN(username)) {
    username = "Guest";
  }

  if (role === "" || role === null ||
    role === undefined || role === 0 ||
    role === false || Number.isNaN(role)) {
    role = "member";
  }

  const finalString = `${username} (${role})`;
  console.log("finalString :", finalString);
}

formatUserLabel("Aarav", "admin");
formatUserLabel("", "editor");
formatUserLabel(null, "");
formatUserLabel("Sneha", undefined);
formatUserLabel(0, false);
formatUserLabel(false, NaN);
formatUserLabel(NaN, 0);
formatUserLabel("Rahul", "developer");