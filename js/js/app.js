// // foydalanuvchidan ma'lumot olish

// prompt('ismingizni kiriting: ') // string
// confirm("ro'yxatdan o'tishni xohlaysizmi? ") //boolean

// // foydalanuvchiga ma'lumot berish

// alert("done!") //foydalanuvchi uchun
// console.log("this is console message") //developerlar uchun 

// console.error("this is error message")
// console.warn("this is warn message")
// console.table({user: "user name", age: 20})


// // o'zgaruvchilar
// let userAge = 15 //qiymatini o'zgartirsa bo'ladigan o'zgaruvchilar nomi 
// console.log(userAge);
// userAge = 16
// console.log(userAge)

// const userBirthYear = 2011 //o'zgarmas qiymatlarni saqlash uchun
// // userBirthYear = 2012
// console.log(userBirthYear);

const userName = prompt("ismingizni kiriting: ")
const userAge2 = prompt("yoshingizni kiriting: ")
alert(userName + ", ustoz" + (2026 - userAge2)  + "-yilda tug'ilgansiz")