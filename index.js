const mongoose = require('mongoose');

main()
    .then(()=>{
        console.log("connected");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number
})

const User=mongoose.model("User",userSchema); 

// const user2=new User({
//     name:"martin",
//     email:"martin@gmail.com",
//     age: 28,
// })

// user2
//     .save()
//     .then((res)=>{
//     console.log(res)
// })
//     .catch(err=>{
//         console.log(err);
// })

// User.insertMany([
//     {name:"Ashiwn",email:"ashmali@gmail.com",age:20},
//     {name:"mali",email:"mali77@gmail.com",age:40},
//     {name:"messi",email:"messi@gmail.com",age:50},
// ]).then((res)=>{
//     console.log(res);
// });

// User.findOne({age:{$gt:40}})
// User.findOne({_id:"695505c473103db229609aff"})
 
// User.findById("695505c473103db229609aff")
//     .then((res)=>{
//     // console.log(res[0].name);
//     console.log(res);
// })
//     .catch((err)=>{
//         console.log(err);
// }); 

// User.updateOne({name:"ronaldo"},{age:34}).then((res)=>{
// User.updateMany({age:{$gt:45}},{age:55})
// User.findOneAndUpdate({name:"messi"},{age:90},{new:true})
//     .then((res)=>{
//     console.log(res);    
// })
//     .catch((err)=>{
//         console.log(err);
//     });


// User.deleteOne({name:"messi"}).then(res=>{
// User.deleteMany({age:40}).then(res=>{
User.findByIdAndDelete("695505c473103db229609afd").then(res=>{
    console.log(res);
})


const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLength:20
    },
    author:{
        type:String,
    },
    Price:{
        type:Number,
        min:[1,"Price is too low for this item"]  
    },
    discount:{
        type:Number,
        default:0,
    },
    category:{
        type:String,
        enmu:["fiction","non-fiction"]
    },
    genre:[String],
})

const Book=mongoose.model("Book",bookSchema);
Book.findByIdAndUpdate("'6955040ec0baadca7ac9e7df",{price:-500}).then(res=>{
    console.log(res)
})
    .catch(err=>{  
        console.log(err)
    })
// let book1=new Book({
//     title:"Marvel Comics",
//     price:500,
//     category:"fiction"   
// })

// book1
//     .save()
//     .then((res)=>{
//     console.log(res)
// })
// .catch((err)=>{
//     console.log(err)
// })

