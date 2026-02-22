let productDiv = document.getElementById("product-div")
let span= document.getElementById("span")

let carshop=JSON.parse(localStorage.getItem("car-shop"))
span.innerText=carshop.length
 
function handleDrawCofesDiv(){
    let cofes=JSON.parse(localStorage.getItem("cofes"))
      
    productDiv.innerHTML=""
     
    cofes.forEach((item)=> {
        
        productDiv.innerHTML+=`
            <div class="bg-blue-50 w-[256px] h-[310px] rounded-tr-2xl rounded-bl-2xl ">
            <img src="images/${item.images}" class="px-12">
            <h3 class="text-xl font-bold px-8">${item.name}</h3>
            <p class="text-center items-center text-md text-stone-500 py-2">${item.description}</p>

            <div class="flex gap-2 mx-4 ">
                <h1 class="text-xl font-bold text-brown pt-2"><span class="text-md text-stone-500">R$ </span>${item.price}</h1>
                <div class="flex gap-2 bg-gray-400 rounded-xl p-2">
                    <button onclick="removeCofeToStorange(${item.id})" class="text-stone-500 text-3xl">-</button>
                    <p id="count${item.id}" class="text-2xl">0</p>
                    <button onclick="addCofeToStorange(${item.id})" class="text-stone-500 text-3xl">+</button>
                </div>
                 <img onclick="deleteCofe(${item.id})" class="bg-violet-700 p-2 rounded-lg" src="./images/Vector2.png" >
            </div>
        </div>
        `

    });
    countCofe()
}


function countCofe(){
    
    let carshop=JSON.parse(localStorage.getItem("car-shop"))|| []

   carshop.forEach((item)=>{
    let p=document.getElementById(`count${item.cofeId}`)
                p.innerHTML=item.count
   })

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
    countCofe()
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
                let p =document.getElementById(`count${item.cofeId}`)
                p.innerText=0
             }else{
                item.count-=1
             }
             
        }
    })
    localStorage.setItem("car-shop", JSON.stringify(carshop))
    span.innerText=carshop.length
   
countCofe() 


}
function deleteCofe (id) {
    let carshop = JSON.parse(localStorage.getItem("car-shop")) || []

    carshop = carshop.filter(item => item.cofeId !== id)

    localStorage.setItem("car-shop", JSON.stringify(carshop))

    let p = document.getElementById(`count${id}`)
    if (p) {
        p.innerText = 0
    }
    span.innerText = carshop.length
}
handleDrawCofesDiv()

