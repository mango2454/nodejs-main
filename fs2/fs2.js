const fs = require('fs').promises;

console.log('시작')
fs.readFile('./fs2.txt', (err, data) => {
    if(err) {
        throw err
    }
    console.log('1',data.toString())
})
fs.readFile('./fs2.txt', (err, data) => {
    if(err) {
        throw err
    }
    console.log('2',data.toString())
})
fs.readFile('./fs2.txt', (err, data) => {
    if(err) {
        throw err
    }
    console.log('3',data.toString())
})


console.log('끝')

//비동기방식으로 순서대로 나오게 하기
console.log('시작')
fs.readFile('./fs2.txt')
.then((data) => {
    console.log(`1번${data.toString()}`)
    return fs.readFile('./fs2.txt')
}).then((data) => {
    console.log(`2번${data.toString()}`)
    return fs.readFile('./fs2.txt')
}).then((data) => {
    console.log(`3번${data.toString()}`)
    return fs.readFile('./fs2.txt')
})
.catch((err) => console.log(err))