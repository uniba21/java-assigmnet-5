// chapter 31 to 34

// 1)


// let now = new Date ();
// console.log(now.toString())


// 2)

//  let months = ["january","february","march","april","may","june","july","august","september","octuber","november","december"];
//  let date = new Date(); 
//  let currentMonth = months[date.getMonth()];
 
//   alert("current month :"  +  currentMonth)

// 3)

// let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

// let today = days[new Date().getDay()];
// alert("today is: " + today.slice(0,3));


// 4)


// const today = new Date();
// const dayOfWeek = today.getDay();

// if (dayOfWeek === 0 || dayOfWeek === 6) {
//     console.log("It's Fun day");
// } else {
//     console.log("It's not a fun day");
// }

// 5)

// const todays = new date();
// const dayofmonths = todays.getdate();

// if(dayofmonths < 16){
//     console.log("first fifteen days")
// }else{
//     console.log("last days of the month");
// }


// 6)


// let now = new Date();

// let millisecondsSinceEpoch = now.getTime();

// let minutesSinceEpoch = millisecondsSinceEpoch / (1000 * 60);

// var totalMinutes = minutesSinceEpoch;

// console.log("Minutes since Jan 1, 1970:", totalMinutes);


// 7)



// let now = new Date();
// let hours = now.getHours();

// if(hours < 12 ){
//     alert("it's AM")
// }else{
//     alert("it's PM")
// }


// 8)

// function getLastDayOfMonth(year, month) {

//   return new Date(year, month + 1, 0).getDate();
// }

// const year = 2024;
// const month = 1; 
// const lastDay = getLastDayOfMonth(year, month);
// console.log("The last day of February ${year} is: ${lastDay}");


// 10)


// const laterDate = new Date(2020, 11, 31);

// console.log(laterDate);


// 11)


// const currentDate = new Date();

// const oneHourAgo = new Date(currentDate);
// oneHourAgo.setHours(currentDate.getHours() - 1);

// document.write(`
//   <p>current date: ${currentDate.toString()}</p>
//   <p>1 hour ago, it was: ${oneHourAgo.toString()}</p>
// `);


// 12)

// const currentDate = new Date();

// currentDate.setFullYear(currentDate.getFullYear() - 100);


// alert("100 years back, it was ${currentDate.toString()}");


// 13)


// const currentYear = new Date().getFullYear();

// const age = parseInt(prompt("Please enter your age:"));

// const birthYear = currentYear - age;

// document.write(`
//   <p>Your age is ${age}</p>
//   <p>Your birth year is ${birthYear}</p>
// `);



// 14)


const customerName = "ABC Customer";
const currentMonth = "February";
const numberOfUnits = 410; 
const chargesPerUnit = 16; 

const netAmountPayable = numberOfUnits * chargesPerUnit;

const latePaymentSurcharge = 350; 

const grossAmountPayable = netAmountPayable + latePaymentSurcharge;

document.write(`
  <h3>K-Electric Bill</h3>
  <p><strong>Customer Name:</strong> ${customerName}</p>
  <p><strong>Month:</strong> ${currentMonth}</p>
  <p><strong>Number of units:</strong> ${numberOfUnits}</p>
  <p><strong>Charges per unit:</strong> Rs. ${chargesPerUnit.toFixed(2)}</p>
  <p><strong>Net Amount Payable (within Due Date):</strong> Rs. ${netAmountPayable.toFixed(2)}</p>
  <p><strong>Late Payment Surcharge:</strong> Rs. ${latePaymentSurcharge.toFixed(2)}</p>
  <p><strong>Gross Amount Payable (after Due Date):</strong> Rs. ${grossAmountPayable.toFixed(2)}</p>
`);