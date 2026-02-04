var num1 = Number(prompt("enter 1st number:"));
var num2 = Number(prompt("enter 2nd number:"));
var output = "";
output += "Your numbers are " + num1 + " and " + num2 + ".<br>";
output += num1 + "^" + num2 + " is " + Math.pow(num1, num2) + "<br>";
output += "round() of " + num1 + " / " + num2 + " is " + Math.round(num1 / num2) + ".<br>";
output += "ceil() of " + num1 + " / " + num2 + " is " + Math.ceil(num1 / num2) + ".<br>";
output += "floor() of " + num1 + " / " + num2 + " is " + Math.floor(num1 / num2) + ".";
document.getElementById("mathOutput").innerHTML = output;

var word = "lowkirkenuinely";
function letterchecker() {
  var letter = prompt("Enter a letter:");
  var index = word.indexOf(letter);
  if (index !== -1) {
    document.getElementById("letterOutput").innerHTML =
      letter + " is the " + (index + 1) +
      "th letter of the mystery word, which is composed of " +
      word.length + " letters!";
  } 
}

function sayname() {
  var name = prompt("Enter your name:");
  document.getElementById("nameOutput").innerHTML =
    "Your name is " + name.toUpperCase() + ".";
}
