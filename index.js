/*console.log("Hello World");
let data=0;
console.log(++data);

let str1="hello"
let str2="hello"
console.log(str1===str2);

let num1=1;
let num2=1;
//console.log(num1==num2);

//logical operator
console.log(true||false);
console.log(!false);
console.log(false||false);

//loops
for(let i=0; i<10; i++){
    console.log(i);
}

const arr=["Sravanthi", "Teju", "Sweety"];
for(let i=0; i<arr.length; i++){
    console.log(arr[i]);
}

arr.map((letter)=>{
    console.log(letter);
})

const nums=[1,2,3,4,5,6,7,8,9]
nums.map((num)=> {
    console.log(num**2)
    //also (num*num)
})

//using for loop
for(let i=0; i<nums.length; i++){
    console.log(nums[i]*nums[i])
}*/

//JSON

const data={
    name:"username",
    email:"random@gmail.com",
    phone:[1234,5678],
    address/*(nested_objects)*/:{  //outer NO
        city:"Hyd",                  //inner NO
        state:"TS",
    },
};

console.log(data);
console.log(data.name);
console.log(data.address);


const addr=data.address;
//spread operator
const {name: username, email:usermail, phone, address }=data;
console.log(addr);
console.log(username);
console.log(usermail);
console.log(address);

//console.log(data);
//console.log(data.name);
//console,log(data.address.city);

const{city, state}=address
console.log(city);
console.log(state);

const emp={
    Id:[1233],
    email:"empname@gmail.com",
    salary:[150000],
};
const {Id,email,salary}=emp;
console.log(salary);
console.log(email);
console.log(Id); 

const users=[
    {
        name:"username-2",
        email:"random@gmail.com",
        phone:[1234,5678],
        address:{
            city:"Hyd",
            state:"TS",
        },
    },
    {
        name:"username-2",
        email:"random2@gmail.com",
        phone:[1234,5678],
        address:{
            city:"Bnglr",
            state:"KA",
        },
    },
];

users.map((user)=> {
    console.log(user.address);
    console.log(user.address.city);
});



const nums=[1,2,3,4,5,6,7,8,9];
const addNum=(nums)=>{
    sum=0;
    nums.map((i)=> {
        sum=sum+i;
    });
    return sum
}
console.log(addNum(nums));