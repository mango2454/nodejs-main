const util = require('util');
const crypto = require('crypto');
const { EventEmitterAsyncResource } = require('events');

const addFubction = util.deprecate((x, y) => {
    console.log(x + y);
},'addFunction은 더 이상 사용되지 않습니다.')

addFubction(1, 2);

const randomBytesPromise = util.promisify(crypto.randomBytes);
randomBytesPromise(64)
.then((buf) => {
    console.log(buf.toString('base64'))
})
.catch((error) => {
    console.error(EventEmitterAsyncResource)
})

