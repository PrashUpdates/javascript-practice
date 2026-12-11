/*
Level 1 — Practice Question 8 (Strings, Indexing & Case Normalization)

Write a function called "formatTag(rawTag)" that takes a raw tag string and cleans it into a standardized "#tag" format.

1. Validate the input:
   * If rawTag is not a string (typeof rawTag !== "string"), print "Invalid tag" and stop execution using return.

2. Clean the string:
   * Use .trim() to remove leading and trailing spaces.
   * Use .toLowerCase() to convert the string to lowercase.
   * If the resulting string is empty, print "Empty tag" and return.

3. Format the tag:
   * Check whether the first character ([0] or .startsWith("#")) is "#".
   * If it does not start with "#", add "#" at the beginning.
   * Print the final formatted tag.

Test Cases:

formatTag("  JavaScript  ");  // "#javascript"
formatTag("#React");          // "#react"
formatTag("   ");             // "Empty tag"
formatTag(null);              // "Invalid tag"

*/


function formatTag(rawTag) {

  if (typeof rawTag !== "string") {
    console.log("Invalid tag");
    return;
  }

  const cleanTag = rawTag.trim().toLowerCase();

  if (cleanTag === "") {
    console.log("Empty tag");
    return;
  }

  if (!cleanTag.startsWith("#")) {
    console.log("#" + cleanTag);
  } else {
    console.log(cleanTag);
  }
  
}


formatTag("  JavaScript  ")
formatTag("#React")
formatTag("   ")
formatTag(null)
