/*
Level 1 — Practice Question 5 (Loops & break / continue)

Write a function called "processScores(scores)" that takes an array of numbers and performs the following tasks:

1. Stop the loop:
   * If a negative number (score < 0) is encountered while looping, immediately stop the loop using "break".
   * Do not process any scores that come after the negative number.

2. Skip zero:
   * If score === 0, skip it using "continue".
   * Do not include zero in either the pass count or fail count.

3. Check pass or fail:
   * If score >= 40, print "Pass" and increment passCount.
   * Otherwise, print "Fail" and increment failCount.

4. Print the final counts:
   * After the loop ends, print the total passCount and failCount.

Test Cases:

processScores([75, 0, 32, 88, -1, 95]);
processScores([50, 20, 40]);

*/

function processScores(scores) {

  let passCount = 0;
  let failCount = 0;

  for (let i = 0; i < scores.length; i++) {

    let score = scores[i];

    if (score < 0) {
      break;
    }

    if (score === 0) {
      continue;
    }

    if (score >= 40) {
      console.log("Pass");
      passCount++;
    } else {
      console.log("Fail");
      failCount++;
    }
  }

  console.log("Pass Count: ", passCount);
  console.log("Fail Count: ", failCount);

}

processScores([75, 0, 32, 88, -1, 95]);
processScores([50, 20, 40]);
