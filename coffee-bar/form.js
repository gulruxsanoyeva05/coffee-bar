let basket = document.getElementById("basket")
let cofePrice= document.getElementById("cofe-price")
let totalPrice= document.getElementById("total-price")

function drawBasket(){
  let carshop=JSON.parse(localStorage.getItem("car-shop")) 
  basket.innerHTML=""
 
  let sum=0
  carshop.forEach(item =>{
       
    let cofes=JSON.parse(localStorage.getItem("cofes")) 
    cofes.forEach((cofe)=>{
        if(cofe.id==item.cofeId){          
            product=cofe
        }  
    })
    
    sum+=item.count*product.price
  
    
    basket.innerHTML+=`   
    <div class=" flex gap-4 ">  
     <div >
      <img class="w-[64px] h-[64px]" src="./images/${product.images}" alt="">
    </div>
    
      <div class=" gap-2 my-2">
        <h1 class="item-name">${product.name}</h1>
  <div class="flex gap-2 ">
    <div class="flex bg-gray-300 rounded-xl p-2 w-[72px] gap-2">
      <button onclick="removeCofeToStorange(${product.id})" class="text-2xl text-violet-500 cursor-pointer" >-</button>
      <p   class="text-2xl">${item.count}</p>
      <button  onclick="addCofeToStorange(${product.id})" class="text-2xl text-violet-500 cursor-pointer" >+</button>
  </div>
<div onclick="removeCarShop(${product.id})"  class="bg-gray-300 rounded-xl p-2 flex">
    <img class="w-8 h-8" src="./images/Icon (1)3.png" alt="">
 <p class="text-md">Remover</p>
</div>
  </div>
  
      </div>
      <div>
      <h1 class="text-xl text-gray-500">R$ ${product.price * item.count}</h1>
      </div>
     
      </div>
      `

   
  })
cofePrice.innerHTML=sum
totalPrice.innerHTML=sum+350

}
function addCofeToStorange(id){
    let carshop= JSON.parse(localStorage.getItem("car-shop"))
    if(!carshop){
        carshop=[]
        let obj={
            cofeId:id,
            count:1
        }
        carshop.push(obj)
        localStorage.setItem("car-shop", JSON.stringify(carshop))
        span.innerText = carshop.length
    }
    let isHave=true
    carshop.forEach((item) =>{
        if(item.cofeId==id){
            isHave=false
            item.count+=1
        }
    })
    if(isHave){
        let obj={
            cofeId:id,
            count:1
        }
        carshop.push(obj)
    }
    localStorage.setItem("car-shop", JSON.stringify(carshop))
    span.innerText=carshop.length
    drawBasket()
}
function removeCofeToStorange(id){
    let carshop= JSON.parse(localStorage.getItem("car-shop"))
    if(carshop==null){
        return
    }
    carshop.forEach((item, index) =>{
        if(item.cofeId==id){
             if(item.count==1){
                carshop.splice(index, 1)
             }else{
                item.count-=1
             }
             
        }
    })
    localStorage.setItem("car-shop", JSON.stringify(carshop))
    span.innerText=carshop.length
    drawBasket()
}
function removeCarShop (id) {
    let carshop = JSON.parse(localStorage.getItem("car-shop")) || []

    carshop = carshop.filter(item => item.cofeId !== id)

    localStorage.setItem("car-shop", JSON.stringify(carshop))

    let p = document.getElementById(`count${id}`)
    if (p) {
        p.innerText = 0
    }
    span.innerText = carshop.length
    drawBasket()
}
  drawBasket()























// function findCofeById(cofeId){
//   let carshop=JSON.parse(localStorage.getItem("car-shop")) ||[]
//   return cofes.find(item=>item.id==cofeId)||[]
// }


// function confirmOrder(){
//   let fio= document.getElementById("fio").value
//   let location= document.getElementById("location").value
//   let phone= document.getElementById("phone").value
//   if(fio.length<3 || location.length<3 || phone.length<9){
//     alert("iltimos malumotlarni to'liq kirit")
//     return;
//   }
//   let carshop=JSON.parse(localStorage.getItem("car-shop")) 
//   if(carshop ==null || carshop.length==0){
//     alert("iltimos mahsulotni kirit")
//     return;
//   }
//   let obj={
//     fio,
//     location, 
//     phone,
//     orders:carshop
//   }
//   location.
//   localStorage.setItem("orders", JSON.stringify(obj))
// }