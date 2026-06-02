import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './assets/Components/Header';
import Hording from './assets/Components/Hording';
import Choose from './assets/Components/Choose';
import Women from './assets/Components/Women';
import Men from './assets/Components/Men';
import Kids from './assets/Components/Kids';
import Connect from './assets/Components/Connect';
import Policy from './assets/Components/Policy';
import Users from './assets/Components/Users';

import Fal from './assets/Components/Fal';
import Cards from './assets/Components/Cards';



const App = () => {
  //  let name = "amit"
   let brand = "kid Fashion "

   let price =200

  //  let first = 900
  //  let womens = 600
  //  let woment = 700
  //  let womenfo = 800

  //  let menf = 700

  //  let childprice= 800

// array
// const fruits = ["apple","banana"]


////Header Section///

const WomenSection ={
  // name:"Women Wear",
  womendress1:"Attire",
  womendress2:"Sari",
  womendress3:"Sandal",
  womendress4:"Bag"

}

const MenData ={
  // name:"Men Wear",
  mendress1:"Hoddie",
  mendress2:"Workout Set",
  mendress3:"Watch",
  mendress4:"Converse"

}

const KidData ={
  // name:"Kid Wear",
  kiddress1:"Barbie Set",
  kiddress2:"Pink Set",
  kiddress3:"Double Set",
  kiddress4:"White Set"

}

//objects 
const userData = {
  name : "Search",
}


//Hording Section

const Hordingfirst ={
  name:"Women Fashion",

}

const Hordingsecond ={
  name:"Men Fashion",
  
}

const Hordingthird ={
  name:"Kid Fashion",
  
}




//Choose Section

const Firstchoose ={
  name:"Women Wear",
  
}

const Secondchoose ={
  name:"Men Wear",
  
}

const Thirdchoose ={
  name:"Kid Wear",

}






//Women section//
const first = {
  name:"Western",
  price:9000
}

const Data ={
  name:"Sari",
  price:6200
}

const Third ={
  name:"Sandal",
  price:1600
}

const fourth ={
  name:"Bag",
  price:3600
}

///Mens Section///

const Menfirst ={
  name:"hoddie",
  price:9600
}

const Mensecond ={
  name:"Workout Set",
  price:5600
}

const Menthird ={
  name:"Converse",
  price:2500
}

const Menfourth ={
  name:"Watch",
  price:3000
}

///Kids Section///

const Kidfirst ={
  name:"Barbie Set",
  price:2600
}

const Kidsecond ={
  name:"Double Set",
  price:4000
}

const Kidthird ={
  name:"BabyPink Set",
  price:3300
}

const Kidfourth ={
  name:"White Set",
  price:1000
}


// array of objects 


const DummyUsers = [{
  id : 1,
  name: "amit",
  age:12
},
{
  id:2,
  name: "suraj",
  age:16
},
{
  id:3,
  name:"ram",
  age:14
}

]

///product

const Fruits = [{
  id:1,
  name :"Apple",
  quantity:-2
},
{
  id:2,
  name:"Mango",
  quantity:-3
},
{
  id:3,
  name:"Banana",
  quantity:-4

}]


const Dummycards =[{
  id:1,
  name:"Watch",
  price:150,
  quantity:1,
  img:"watch.webp"

},
{
  id:2,
  name:"Bag",
  price:100,
  quantity:2,
  img:"Bag.webp"
},
{
  id:3,
  name:"Clothes",
  price:2000,
  quantity:1,
  img:"sari.webp"
},
{
  id:4,
  name:"Hoddie",
  price:1500,
  quantity:1,
  img:"hoddie.webp"
},
{
  id:5,
  name:"Workout",
  price:2000,
  quantity:2,
  img:"workout.webp"
}]


  return (
    <div>
     <Header WomenSection={WomenSection} MenData={MenData} KidData={KidData} userData={userData}/>

     <Hording  Hordingfirst={Hordingfirst} Hordingsecond={Hordingsecond} Hordingthird={Hordingthird}/>

     <h1>Choose a Section</h1>

     <Choose Firstchoose={Firstchoose} Secondchoose={Secondchoose} Thirdchoose={Thirdchoose}/>

     <h1>Womens wear</h1>

     <Women first={first} Data={Data} Third={Third} fourth={fourth}/>

     <h1>Mens wear</h1>

     <Men Menfirst={Menfirst} Mensecond={Mensecond} Menthird={Menthird} Menfourth={Menfourth} />

     <h1>Kids wear</h1>

     <Kids Kidfirst={Kidfirst} Kidsecond={Kidsecond} Kidthird={Kidthird} Kidfourth={Kidfourth}/>

     <Users DummyUsers={DummyUsers}/>

     <Fal Fruits={Fruits}/>

     


     <Connect/>

     <Policy/>

<div className="flex gap-10 items-center justify-between mt-4 ">

{
  Dummycards.map((value)=>{
    return(
       
      <div className='max-w-sm rounded-2xl overflow-hidden shadow-lg border bg-white p-4 hover:shadow-xl transition duration-300'>
      
      <img
        src={value.img}
        alt="Product"
        className="w-full h-48 object-cover rounded-xl"
      />
      <div className="mt-4">
        <h2 className="text-xl font-bold">{value.name}</h2>
        <p className="text-gray-500 text-sm mt-1">
          High-quality sound with noise cancellation.
        </p>

        {/* Price */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-blue-600">
           Rs {value.price}
          </span>

          <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-blue-600">
           {value.quantity}
          </span>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800">
            Add to Cart
          </button>
        </div>
      </div>
      </div>
      </div>
      
       
      
    )
  })
 
}

 </div>


    </div>
  )
}

export default App
