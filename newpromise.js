let Promise1 = new Promise((resolve,reject) => {
    setTimeout(() => {
      resolve("Promise 1 resolved")
    },6000)})

let Promise2 = new Promise((resolve,reject) => {
    setTimeout(() => {
      resolve("Promise 2 resolved")
    },3000)})

Promise1.then((m)=>{
    console.log(m);
    Promise2.then((m2)=>{
        console.log(m2);
    })
})