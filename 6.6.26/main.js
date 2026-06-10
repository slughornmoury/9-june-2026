// for loop syntax
// for(expr-1; expe-2; expe-3){
//     // code block here
// }

// for(let i=0;i<=50;i++){
//     console.log(`$(i).Optimus Prime`);
// }


// for(let i=0; i<=100;i++){
//    if (i%2===0)
//     console.log(i, "the number is even");
//    else 
//     console.log(i, "The number is odd")
// }
// let sum = 0;
// for (let i = 0; i <= 10; i++) {
//     sum += i;
//     console.log(sum, "the summation")
// }

// let sum1= 0;
// for(let i=0;i<=5;i++){
//     sum+=i;
//  console.log(sum1, "sum")
// }

// while(condition){
//     // code block
// }
// let i = 0;
// while (i <= 5) {
//     console.log(i);
//     i++;
// }
// let i = 0;
// do {
//     console.log(i);
//     i++;
// }
// while (i <= 10)


// // loop break & continue
// for(let i=1;i<=10;i++){
//     if(i===3){
//         break;

//         // after 3 stop printing


//     }
//      console.log(i);
// }

// for(let i=1;i<=10;i++){
//     if(i===6 ||i===3||i===7){
//         continue;

//         // skip 3,6,7 and print rest


//     }
//      console.log(i);
// }
//empty array
// const fruits=[]

// const fruits1=["apple","mango","lichi","banana"]

// for(const fruit of fruits1){
//     console.log(fruit)
// }

// const user={
//     name: "Optimus Prime",
//     age:1000,
//     occupation: "Leader"

// }
// // access only keys
// for (let key in user){
// console.log(key);
// }
// // access only key values
// for (let key in user){
// console.log(user[key]);
// }


// // forEach loop
// const numbers=[12,30,40,44,60]
// // function=callback
// numbers.forEach(function(num){
// console.log(num);
// })

// for (i = 0; i <= 5; i++) {
//     /* this loop will work form 0-5
//     i=0:initialization,
//     i<=5:condition, 
//     i++:increment,
//     i--:decrement */

//     console.log(i, "meawoooooo!")
// }


// for (i=0;i<=1000;i++){
//     console.log(i,"hiiii!")
// }

// for (i=1000;i>=0;i--){
//     console.log(i,"v!")
// }
// for (i=100;i>=0;i--){
//     console.log(i,"volt!")
// }
// let i = 0;
// while (i <= 5) {
//     console.log(i, "meawoooooo!")
//     i++;
// }
//  let i = 0;
//  while(i<=1000){
//     console.log(i,"Vhoot!👻")
//     i++;
//  }


// leti=10;
// while(i>=1){
//     console.log(i,"petni🤖");
//     i--;
// }

// 7 June 2026

// js date object
// let time = new Date();
// console.log(time);
// // toLocaleTimeString() method
// let timeBangladesh=time.toLocaleTimeString(
// )
// console.log(timeBangladesh);
// // toLocaleDateString() method
// let timeBangladesh1=time.toLocaleDateString()
// console.log(timeBangladesh1);

// let anotherTime = new Date();
// // toLocaleString() method
// let fullDateTime = anotherTime.toLocaleString();
// console.log(fullDateTime);

// let time=new Date();
// // getFullYear() method
// let year=time.getFullYear();
// console.log(year);
// // getMonth() method
// let month=time.getMonth();
// console.log(month);
// // month will be 5 because month starts from 0 in js
// let time=new Date();
// // getDay() method returns the day of the week as a number (0-6) where 0 represents Sunday, 1 represents Monday, and so on up to 6 which represents Saturday.
// let day=time.getDay();
// console.log(day);        
// 
// let hours=time.getHours();
// console.log(hours);
// let minutes=time.getMinutes();
// console.log(minutes);
// let seconds=time.getSeconds();
// console.log(seconds); 
// let milliseconds=time.getMilliseconds();
// console.log(milliseconds);

// setDate() method allows you to set the day of the month for a specific date object. It takes an integer value representing the day of the month (1-31) and updates the date accordingly. If the provided value exceeds the number of days in the month, it will adjust the month and year accordingly.

// const d=new Date("1 january 2024");
// let t= d.toLocaleString();
// console.log(t);

// let students = ['Jim', 'Shihab', 'Rakib', 'Mou', 'Afia', 'Fagun'];
// console.log(students);
// console.log(students[3])
// students[1] = "New Person"
// console.log(students[1])
// console.log(typeof (students))
// // let arraylength = students.length;
// // console.log(arraylength);
// // let arraylength1 = students.length+1;
// // console.log(arraylength1);
// // let arraylength2 = students.length-1;
// // console.log(arraylength2);
// console.log(students.length-1);

// let numbers=[1,2,4,6];
// console.log(numbers);
// console.log(numbers[2]);
// console.log(numbers,[numbers.length-1])

// // array push
// numbers.push(8);
// console.log(numbers);
// // array unshift
// numbers.unshift(100)
// console.log(numbers)

// // array pop
// numbers.pop();
// console.log(numbers)

// // array shift
// numbers.shift()
// console.log(numbers)


// let numbers=[1,2,4,6];
// console.log(Array.isArray(numbers));

// let numbers1='hello';
// console.log(Array.isArray(numbers1));

// // array merge
// const arr1 = ["Cecilie", "Lone"];
// const arr2 = ["Emil", "Tobias", "Linus"];
// const children = arr1.concat(arr2);
// console.log(children)

// let math= Math.E;
// console.log(math);

// let math1= Math.PI;
// console.log(math1);

// let math2= Math.SQRT2;
// console.log(math2);

// let math3= Math.log10;
// console.log(math3);
// console.log(Math.round(Math.random())*100);
// // set method
// const letters = new Set(["a","b","c","5"]);
// letters.add("d");
// letters.add("d");
// console.log(letters);
// console.log(letters.has("e"));
// console.log(letters.has("b"));

// // map method
// const fruits = new Map([
//   ["apples", 500],
//   ["bananas", 300],
//   ["oranges", 200]
// ]);
// fruits.set("mangos", 100);
// console.log(fruits.get("apples"));

// const animals = new Map([
//   ["chicken", 500],
//   ["snakes", 300],
//   ["fishes", 200]
// ]);
// animals.set("giraffe", 100);
// console.log(animals.get("snakes"));
// referrence error
// let x = 5;

// try {
//   x = y + 1;
// } catch(err) {
//   let text = err.name;
//   console.log(text);
// }
// 8 june 2026
// temporal
// const birthday= Temporal.plaindate.from("1995-05-15");
// console.log(birthday.year);

// js polyfill library theke imported
// const { Temporal } = require('@js-temporal/polyfill');

// const birthday = Temporal.PlainDate.from("2000-05-15");

// console.log(birthday.year);  // 2000
// console.log(birthday.month); // 5
// console.log(birthday.day);   // 15

// const instant = Temporal.Instant.from(
//   "2026-06-08T12:30:45.123456789Z"
// );

// console.log(instant.toString());

// const now = Temporal.Now.instant();

// console.log(now.toString());

// const later = instant.add({
//   hours: 2,
//   minutes: 30,
// });

// console.log(later.toString());

// const date = Temporal.PlainDate.from("2026-06-08");

// console.log(date.year);
// console.log(date.month);
// console.log(date.day);


// // JSON
// let person={
//   firstName:"Optimus",
//   lastName:"Prime",
//   location:"Cybertron",
//   age:1000
// }

// console.log(person);

// // js object to json str
// let jsonString= JSON.stringify(person);
// console.log(jsonString);
// // json str to js object
// let newObject=JSON.parse(jsonString);
// console.log(newObject);

// // Synchronous
// console.log("a");
// console.log("b");
// console.log("c");
// console.log("d")

// // asynchronous
// console.log("Start")
// setTimeout(()=>{
// console.log("API Data");
// },5000);

// console.log("End");

// // asynchronous promise
// const myPromise= new Promise((resolve, reject) => {
//   let success= true;
//   if(success){
//     resolve("Date loaded succes");
//   }
// })
// DOM
// document.getElementById("web-7").innerHTML=("Our First Dom");
// document.getElementById("web-71").innerHTML=("Our 2nd Dom");
// document.getElementsByTagName("h3")[0].innerHTML=("Our 3rd Dom");
// document.getElementsByClassName("c1")[0].innerHTML=("Our 4rd Dom");
// document.querySelector


// const image= document.getElementById("myimg");
// const button= document.getElementById("toggle");
// button.addEventListener("click",function(){
//   if(image.src.endswith(/deco))
// })

//   function lightOn() {
//             document.getElementById('myImage').src = 'light on';
//         }

//         function lightOff() {
//             document.getElementById('myImage').src = 'light off';
//         }



// // BOM
// window.alert("Are you Sure?");
// window.confirm("Are you confirm to read this?");
// window.prompt("Enter your Name:");

// onclick
function opengoogle(){
  window.open("https://www.google.com/")  
}

function opencontactpage(){
    window.open("contact.html", "_blank")
}



let mywindow;
function openwindow(){
    mywindow= window.open("https://www.facebook.com/", "_blank", "width=400", "height=300")
}

function closewindow(){
mywindow.close("https://www.facebook.com/");
}

console.log(screen.width);
console.log(screen.height);
console.log(screen.availHeight);
console.log(screen.availWidth);
console.log(screen.colorDepth);
console.log(screen.pixelDepth);

console.log(window.location.href);
console.log(window.location.hostname);
console.log(window.location.pathname);
console.log(window.location.protocol);
// console.log(window.location.assign());
console.log(navigator);
console.log();

function myFunction() {
  alert('Hello');
}


let myVar = setInterval(myTimer, 1000);
function myTimer() {
  const time = new Date();
  document.getElementById("demo").innerHTML = time.toLocaleTimeString();
}