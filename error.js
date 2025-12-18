setInterval(()=> {
    console.log('시작')
    try {
        throw new Error('서버 고장내기1일차');
    }catch(err) {
        console.log(err)
    }
},2000)