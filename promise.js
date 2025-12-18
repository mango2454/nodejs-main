// import { resolve } from "path";

// const condition = true;

// const promise = new Promise((resolve, reject) => {
//     if (condition) {
//         resolve("성공");
//     }else {
//         reject("실패")
//     }
// })


// promise
// .then((message) => {
//     console.log(message)
// }).catch((err) => {
//     console.log(err)
// }).finally(() => {
//     console.log('무조건')
// })



const promise1 = Promise.resolve('성공1')
const promise2 = Promise.reject('실패1')
const promise3 = Promise.resolve('성공2')

Promise.allSettled([promise1, promise2, promise3])
.then((result) => {
    console.log(result)
}).catch(err => console.log(err))