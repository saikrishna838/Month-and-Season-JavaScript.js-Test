// Month & Season


// The goal of this coding exam is to quickly get you off the ground with Switch Statement.
// Given month as an input, write a JS program to find the corresponding season using Switch Statement.
// Log "Invalid Month" in the console if an invalid month is given.
// Months
// Season
// December - January
// Winter
// February March
// Spring
// April - June
// Summer
// July - September
// Monsoon
// October November
// Autumn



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

  // Fixed switch statement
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
        console.log("Summer");
        break;
    case "July":
    case "August":
    case "September":  // Fixed: Capital S
        console.log("Monsoon");
        break;
    case "October":
    case "November":
        console.log("Autumn");
        break;
    default:
        console.log("Invalid Month");
  }
  
  console.log("Code executed successfully!");
}
