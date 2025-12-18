const os = require('os');


console.log('운영체제 정보------------------------------')
console.log("os.arch()", os.arch()); 
console.log("os.platform()", os.platform());
console.log("os.type()", os.type()); //운영체제 종류를 보여준다
console.log("os.uptime()", os.uptime());//운영체제 부팅 이후 흐른 시간을 보여준다
console.log("os.hostname()", os.hostname());//컴퓨터의 이름을 보여준다
console.log("os.release()", os.release());//운영체제의 버전을 보여준다



console.log('경로-------------------------------------')
console.log('os.homedir()', os.homedir())//홈 디렉터리경로를 보여준다
console.log('os.tmpdir()', os.tmpdir())//임시파일 저장 경로를 보여준다


console.log("cpu정보-------------------------------------");

console.log("os.cpus()", os.cpus());//컴퓨터의 코어정보를 보여준다
console.log("os.cpus().length", os.cpus().length);

console.log("메모리 정보-------------------------------------");
console.log("os.freemem()", os.freemem());//사용가능한메모리를 보여준다
console.log("os.totalmem()", os.totalmem());//전체메모리 용량을 보여준다

