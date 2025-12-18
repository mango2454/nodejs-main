const url = require('url');

const { URL} = url;

const myURL = ('https://github.com/mango2454/appProject');

console.log(myURL);
console.log(url.format(myURL))