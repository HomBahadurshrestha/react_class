/*// function addingOne(numbers){
//     let result=[];
//     for(let i=0;i<numbers.length;i++){
//         let plusOne=numbers[i]+1;
//         result=[...result,plusOne];
//     }
//     return result;
// }
// addingOne([1,2,3])
const numbers=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// higher order function
// map ma argument vitra arrow function use hunxa 
const newNumbers=numbers.map((item)=>item+1);
// filter ma argument vitra condition wa boolean cond(true or false use hunxa)
// const filterNumbers=numbers.filter((item)=>item % 2 ===0);
const oddNumbers=numbers.filter((item)=>item % 2 !==0);
const value=false;
const ulto=!value;

const users=[
{name: "ram", age:12},
{name:"shyam",age:32},
{name:"sita",age:52}
];
const foundUser=users.find((item)=>item.name==='ram')
const arr=[2, 4, 6]
arr.pop();

// const promise =new Promise((resolve,reject)=>{

})

let hasError=false;
const promise=new Promise((resolve,reject)=>{
    if(hasError){
        reject({message:"error occured"});
    } else{
        resolve ({
            message:"data fetched",
            user:{
            id:1,
            name:"hom",
            },
        });
    }
});
// promise
//    .then((res)=>{
//     console.log(res);
// })
// .catch((e) => console.log({e}));

//async code non-blocking code
async function main(){
    try{
const res=await promise;
console.log({res});
    } catch(err){
        console.log("error is",err);
    } finally{
        console.log("finally");
    }

}
main();

setTimeout(() => {
    console.log("hello");
},5000);

function toRunLater(){
    console.log("hello");
    console.log("hi");
}
setTimeout(toRunLater,5000);

function sleep(ms){
    return new Promise ((resolve)=>{
        setTimeout(resolve,ms);
    });
}
async function sleepChecker(){
    console.log("before sleep");
    await sleep(2000)
    console.log("after sleep");
}
    */

console.log("js attach vayo");
// const el=document.getElementById("main_heading");
// el.innerHTML=`<p>heading is hom</p>`;
// console.log({el});

const button=document.getElementById("click_me");

console.log("button is",button);

button.addEventListener("click",handleButtonClick);

function handleButtonClick(){
    console.log("button clicked");
}
const temp="swikar, ram, hari";
const valuesArray=temp.split(", ")
const people=["ram", "shyam", "sita"];