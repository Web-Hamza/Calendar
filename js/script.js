const date = new Date();

let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let mon = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

document.getElementById('date').innerHTML = date.getDate();
document.getElementById('day').innerHTML = days[date.getDay()];
document.getElementById('month').innerHTML = mon[date.getMonth()];
document.getElementById('year').innerHTML = date.getFullYear();
