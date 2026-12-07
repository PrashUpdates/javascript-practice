let num = 5;

funtion checkInput(val){
  if (typeof val === number) {
    if (Number.isNaN(val)) {
      console.log("Valid Number")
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

checkInput(num);

i am prash