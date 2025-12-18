const path = require('path');

const string = __filename;

console.log('path.sep: ', path.sep); //경로의 구분자입니다
console.log("path.delimiter: ", path.delimiter);//환경 변수의 구분자 입니다, 윈도우는 세미콜론 리눅스,유닉스는 콜론
console.log('----------------------------------')
console.log('path.dirname() : ', path.dirname(string));//파일이 위치한 폴더경로를 알려준다
console.log('path.extname() :',path.extname(string))//파일의 확장자를 보여준다
console.log('path.basename(): ', path.basename(string))//파이릐 이름을 표시합니다 파일의 이름만 표시하고 싶다면 
// basename의 두번째 인수로 파일의 확장자를 넣으면 된다
console.log('path.basename - extname : ', path.basename(string, path.extname(string)));
console.log("----------------------------------");
console.log('path.parse() : ', path.parse());//파일경로를 root, dir, base, ext, name으로 분리
console.log('path.format() : ', path.format({
    dir:'/Users/mango',
    name: 'path',
    ext: 'js'
}))//path.parse 한객체를 파일로 경로로 합니다
console.log('path.normalize() : ', path.normalize('//users//mango///path.js'));///나 \를 실수로 여러번 사용했거나 
// 혼용했을경우 정상적인 경로로 변환됩니다
console.log("----------------------------------");
console.log("path.osAbsolute(`/users`) : ", path.isAbsolute(`/users`));//파일의 경로가 절대경로인지 상대경로인지 true false로 알려준다
console.log('path.osAbsolute(`./home`) : ',path.isAbsolute('./home'))//
console.log("----------------------------------");
console.log('path.relative() : ', path.relative(`C:\\users\\mango\\path.js`, 'C:\\'))//경로를 두개 넣으면 첫번째 경로에서 두번쨰 경로로 가는법을 알려줌
console.log('path.join(): ', path.join(__dirname,'..','..','/users','.','/mango'));//여러 인수를 넣으면 하나의 경로를 합칩니다 상대경로인 부모 디렉터리와 현위치도 처리함
console.log('path.resolve(): ', path.resolve(__dirname,'..','..','/users','.','/mango'));//path.join과 비슷

//path.join과 path.resolve차이
// /를 만나면 path.resolve는 절대경로로 인식해서 앞의 경로를 무시하고, path.join은 상대경로로 처리합니다

//path.join('/a', '/b', 'c') => /a/b/c/ */
//path.resolve('/a', '/b', 'c') => /b/c */

// 어떤때\\이거쓰고 아딴떼 \
//보통 경로는 \이게 맞지만 자바스크립트에서는\이게 특수문자이므로\\ <- 이것처럼 두개를 쓴다

