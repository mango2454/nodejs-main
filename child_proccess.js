const { spawn } = require('child_process');

const exec = require('child_process').exec;



//const proccess = exec('dir');//맥이면 ls

//proccess.stdout.on('data', function(data) {
 //   console.log(data.toString());
//})


//proccess.stderr.on('data', function(data) {
  //  console.log(error.toString())
//})


const proccess = spawn('python', ['test.py']);//맥이면 ls

proccess.stdout.on('data', function(data) {
    console.log(data.toString());
})


proccess.stderr.on('data', function(data) {
    console.log(error.toString())
})