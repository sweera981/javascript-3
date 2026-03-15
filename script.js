//POS / NEG
var num = 8;
if (num>0){
    console.log("positive num");
}
else {
    console.log("neg num");
}
// EVEN /ODD 
var num = 51;
if (num % 2 ==0){
    console.log("even");
}
else{
    console.log("odd")
}
//ELIGIBILITY
var age = 19;
if (age>=18){
    console.log(" you are eligible to vote");
}
else {
    console.log("you are not eligible to vote");
}
//GRADE
var score = 85;
if (score>=90) {
    console.log("grade A");
}
 else if (score>=80) {
    console.log("grade B");
}
 else if (score>=70) {
    console.log("grade C");
}
 else if (score>=60) {
    console.log("grade D");
}
else if (score>=50) {
    console.log("grade E");
}
else {
    console.log ("grade F");
}
// calculator
var num1 = 10;
var num2 = 0;
var operation = "/";
if (operation=="+"){
    console.log(num1 + num2);
}
else if (operation=="*"){
    console.log(num1 * num2);
}
else if (operation=="-"){
    console.log(num1 - num2);
}
else if (operation=="/"){
    console.log(num1 / num2);
}
  if (num2 !==0){
    console.log(num1 / num2);
}
else {
   console.log("can't divide by zero");
}

