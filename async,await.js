// function delay(ms) {
//     return new Promise((resolve) => {
//         setTimeout(resolve, ms);
//     })
// }


// delay(1000).then(() => {
//     console.log('1초후 실행')
// })

// async function  run() {
//     console.log('시작')

//     await delay(1000);
//     console.log('1초후 실행');

//     await delay(1000);
//     console.log('2초후 실행')
// }

// run();

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({name: 'zero', age: 20})
        }, 1000)
    })
}

function getPosts(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([`${user.name}의 글1`, '글2'])
        }, 1000)
    })
}

async function run() {
    const user = await getUser();
    const posts = await getPosts(user);

    console.log(user);
    console.log(posts)
}

run()