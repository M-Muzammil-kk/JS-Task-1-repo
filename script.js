// let x=Number(prompt(`Enter a number`))
// if(x === 0){
//     alert('zero');
// }else if(x > 0){
//     alert("Positive number");
// }else {
//     alert("Negative number");
// }
// // Task 2
// let x=Number(prompt(`Enter a first number`))
// let y=Number(prompt(`Enter a second number`))
// if(x===y){;
//     alert("Number are equals");
// }else if(x < y){
//     alert("Second no are greater");
// }else{
//     alert("First no are greater");
// }
// // Task 3
// let x=Number(prompt(`Enter a number`))
// if( x%2==0 ){
//     alert("Its even no");
// }else{
//     alert("Its odd no");
// }
// // Task 4)
// let x =Number(prompt(`Enter your age`))
// if(x<13){
//     alert("You are child");
// }else if(x>=13 && x<=19){
//     alert(" You are teenager")
// } if(x>=20 && x<=59){
//     alert("You are adult")
// }else if(x>59)
//     {alert("You are older ")}
// // Task 5)
// let x=Number(prompt(`Enter your salary`))
// if(x < 50000 ){
// alert(` Your bonus is 20% ${x*20/100}Rs`);
// }else if(x>=50000 && x<=100000 ){
//     alert(`Your bonus is 10% ${x*10/100}`);
// }else{
//     alert(`Your bonus is 0.0RS`)
// } 
// // Task 6)

// let x = Number(prompt(`Enter your buy price`)) 
// let y =String(prompt(`you are member type yes or no `))
// if(x<100 && y ==="yes"  ){
//     alert(`Discount ${x/100*5}RS final price ${x-x/100*5}RS `);
// }else if(x>=100 && x<=500 && y ==="yes"){
//      alert(`Discount ${x/100*10}RS final price ${x-x/100*10}RS `);
// }else if(x>500 && y ==="yes"){
//      alert(`Discount ${x/100*20}RS final price ${x-x/100*20}RS `);
// }if(x<500 && y ==="no"){
//     alert(`Discount ${x/100*2}RS final price ${x-x/100*2}RS `);
// }else if(x>500 && y==="no"){
//     alert(`Discount ${x/100*5}RS final price ${x-x/100*5}RS `);
// }
// // Task 8)
// let name = ["rock","paper","scissor"];
//  let x = (prompt(`chose rock, paper,scissor`))
// let y = name[Math.floor(Math.random()* name.length)];
//  alert(`${y}`)
//  if(x==="rock" && y==="scissor"){
//      alert("You won")
//  }else if(x==="scissor" && y==="paper"){
//      alert("You won")
//  }else if(x==="paper" && y==="rock"){
//      alert("You won")
//  }else{
//     alert("Draw")
//  }
// // Task 9)
// let traffic=String(prompt(`Enter traffic light name red, yellow, green`))
// switch (traffic) {
//     case "red":
//        alert(`"Stop"`);
//         break;
// case "yellow": alert(`"Get ready"`);
// break;
// case "green":
//     alert(` "Go"`);
// break;
//     default:
//         alert(`"Invalid signal"`)
//         break;
// }
// // Task 10)
// let x= Number(prompt(`enter a number`))
// let y= Number(prompt(`enter a number`))
// let z= Number(prompt(`enter a number`))
// let find= x>y&&x>z?"1 is greater":
//  y>x&&y>z?"2 is greater":"3 is greater";
// alert(`${find}`)
// // Task 11)
// let year=Number(prompt(`Enter a year`))
// let leap=( year%400===0  )?"leap year":
//          ( year%4===0 &&year%100!==0  )? "leap year":
//          "Not leap year" ;
// alert(`${leap}`)
// // Task 12)
//  let x=Number(prompt(`Enter a number`))
//  let no=
//  (x>-0)?"Positive no":
//  (x<+0)?"Negative no":
//  (x===0)?"zero":"Invalid input";
//  alert(`${no}`);
// // Task 13)
// let x = prompt(`Enter a password`)
// let pass=(x.length<6)?"weak":
// (x.length>=6&&x.length<=10)? "modrate":"strong";
// alert(`${pass}`)
// // Task 14)
// let x= Number(prompt(`Enter a number`))
// let no=(x%2==0&&x%3==0)?"Divisible by 2 or 3":
// (x%2==0)?"Divisible by 2 ":
// (x%3==0)?"Divisible by 3":
// "Not divisible by 2 or 3";
// alert(`${no}`)
// // Task 15)
//  let x=Number(prompt("Enter a total days"));
//  let y=Number(prompt(`Enter a attendance`));
//  if(y/x*100<23/30*100){
//    alert("poor attendance")
//  }else{
//    alert("Keep it up")
//  }
//  let z=Number(prompt(`Enter your marks`))
//  if(z<40){
//    alert(`Fail`)
//  }else{
//    alert("pass")
//  }
//  if(z<40&&y/x*100<23/30*100){
//    alert("You are fail condition are met")
//  }