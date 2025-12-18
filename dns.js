import dns from 'dns/promises';

const ip = await dns.lookup('github.co.kr');
console.log('IP', ip);

const a = await dns.resolve('github.co.kr', 'A')
console.log('A', a);

const mx = await dns.resolve('github.co.kr', 'MX')
console.log('MX', mx);

const cname = await dns.resolve('www.github.co.kr', 'CNAME');
console.log('CNAME', cname)

const any = await dns.resolve('github.co.kr', 'ANY');
console.log('ANY', any)