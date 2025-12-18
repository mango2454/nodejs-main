const fs = require('fs');

//fs.readFile('./fs.txt')
//.then((data) => {
//    console.log(data.toString())
//})
//.catch((err) => {
 //   console.log(err)
//})

//파일생성
fs.writeFile('./wirteFile.txt', '글을 입력합니다', (err) => {
    if(err) {
        throw err;
    }
    fs.readFile('./wirteFile.txt', (err,data) => {
        if(err) {throw err}


    console.log(data.toString());
    })
})