"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString.trim().split("\n").map((str) => str.trim());
  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  const input = readLine();
  const month = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();

/* Please do not modify anything above this line */

  // Write your code here
  
  switch(month) {
    case "December":
    case "January":
    case "February":
        console.log("Winter");
        break;
    case "March":
    case "April":
        console.log("Spring");
        break;
    case "May":
    case "June":
        console.log("Summer")
        break;
    case "July":
    case "August":
    case "september":
        console.log("Monsoon");
        break;
    case "October":
    case "November":
        console.log("Autumn");
        break;
    default:
    console.log("Invalid Month");
            
  }
}