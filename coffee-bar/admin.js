let cofes = [

    {
        id:1,
        name:"Expresso Tradicional",
        description:"O tradicional café feito com água quente e grãos moídos",
        price:300,
        images:"cofe1.png"
    },
    {
        id:2,
        name:"Expresso Americano",
        description:"Expresso diluído, menos intenso que o tradicional",
        price:400,
        images:"cofe2.png"
    },
    {
        id:3,
        name:"Expresso Cremoso",
        description:"Café expresso tradicional com espuma cremosa",
        price:500,
        images:"cofe3.png"
    },
    {
        id:4,
        name:"Expresso Gelado",
        description:"Bebida preparada com café expresso e cubos de gelo",
        price:600,
        images:"cofe4.png"
    },
    {
        id:5,
        name:"Café com Leite",
        description:"Meio a meio de expresso tradicional com leite vaporizado",
        price:700,
        images:"cofe5.png"
    },
    {
        id:6,
        name:"Latte",
        description:"Uma dose de café expresso com o dobro de leite e espuma cremosa",
        price:800,
        images:"cofe6.png"
    },
    {
        id:7,
        name:"Capuccino",
        description:"Bebida com canela feita de doses iguais de café, leite e espuma",
        price:900,
        images:"cofe7.png"
    },
    {
        id:8,
        name:"Macchiato",
        description:"Café expresso misturado com um pouco de leite quente e espuma",
        price:900,
        images:"cofe8.png"
    },
     {
        id:9,
        name:"Mocaccino",
        description:"Café expresso com calda de chocolate, pouco leite e espuma",
        price:900,
        images:"cofe9.png"
    },
     {
        id:10,
        name:"Chocolate Quente",
        description:"Bebida feita com chocolate dissolvido no leite quente e café",
        price:900,
        images:"cofe10.png"
    },
     {
        id:11,
        name:"Cubano",
        description:"Drink gelado de café expresso com rum, creme de leite e hortelã",
        price:900,
        images:"cofe11.png"
    },
     {
        id:12,
        name:"Havaiano",
        description:"Bebida adocicada preparada com café e leite de coco",
        price:900,
        images:"cofe12.png"
    },
     {
        id:13,
        name:"Árabe",
        description:"espBebida preparada com grãos de café árabe e especiariasuma",
        price:900,
        images:"cofe13.png"
    },
     {
        id:14,
        name:"Irlandês",
        description:"Bebida a base de café, uísque irlandês, açúcar e chantilly",
        price:900,
        images:"cofe14.png"
    },
]

let ordersBtn=document.getElementById("ordersBtn")
let productsBtn=document.getElementById("productsBtn")


let locCofes=JSON.parse(localStorage.getItem("cofes"))
if(locCofes==null){
    localStorage.setItem("cofes", JSON.stringify(cofes))
}
let isEdit=-1


let images = ["cofe1.png", "cofe2.png", "cofe3.png", "cofe4.png", "cofe5.png", "cofe6.png", "cofe7.png", "cofe8.png", "cofe9.png", "cofe10.png", "cofe11.png", "cofe12.png", "cofe13.png"]


let imgSelect = document.getElementById("cofe-select")
imgSelect.innerHTML=""

images.forEach((item)=>{
    imgSelect.innerHTML+=`
    <option>${item}</option> 
`

})
let productTable = document.getElementById("product-table")
function handleOrders(){
    ordersBtn.style.display = "block"
    ordersBtn.style.background = "red"
  productsBtn.style.background = "none"
}

function handleProducts(){
    productsBtn.style.display = "block"
    productsBtn.style.background = "red"
 ordersBtn.style.background = "none"
}

function handleDrawCofes(){
    let cofes=JSON.parse(localStorage.getItem("cofes"))
    productTable.innerHTML=""
    cofes.forEach((element, index)=> {
        productTable.innerHTML+=`
          <tr class="border-2  px-2 ">
                                <td class=" text-2xl border-2 px-2">${element.id}</td>
                                  <td class=" text-2xl border-2 px-2"><img src="./images/${element.images}"></td>
                                <td class="text-2xl border-2  px-2">${element.name}</td>
                                <td class="text-2xl border-2  px-2">${element.price}</td>
                                <td class="text-2xl border-2  px-2">
                                <button onclick="handleEditCofe(${index})" class="border-2 px-4 bg-blue-400 rounded-xl">edit</button>
                                 <button onclick="handleDeleteCofe(${index})" class="border-2 px-4 bg-red-400 rounded-xl">delete</button>
                                </td>
                            </tr>
        `
    });
}




function handleSaveCofe(){
    let cofeName = document.getElementById("cofe-name").value
    let cofeDescription = document.getElementById("cofe-description").value
    let cofePrice = document.getElementById("cofe-price").value
    let cofeSelect = document.getElementById("cofe-select").value
let cofes=JSON.parse(localStorage.getItem("cofes"))
  let id=cofes[cofes.length-1].id+1
 
if(cofes==null){
    cofes=[]
}
let cofe={
    id:id+1,
    name:cofeName,
    description:cofeDescription,
    price:cofePrice,
    images:cofeSelect
}

if(isEdit==-1){
    cofes.push(cofe)
}else{
     cofe.id=cofes[isEdit].id
    cofes[isEdit]=cofe
}
localStorage.setItem("cofes", JSON.stringify(cofes))
 document.getElementById("cofe-name").value=""
 document.getElementById("cofe-description").value=""
 document.getElementById("cofe-price").value=""
document.getElementById("cofe-select").value=""
handleDrawCofes()
isEdit=-1
}

function handleDeleteCofe(index){
    let cofes=JSON.parse(localStorage.getItem("cofes"))
    cofes.splice(index,1)
    localStorage.setItem("cofes", JSON.stringify(cofes))
    handleDrawCofes()
}

function handleEditCofe(index){
    isEdit=index
    let cofes=JSON.parse(localStorage.getItem("cofes"))
 document.getElementById("cofe-name").value=cofes[index].name
 document.getElementById("cofe-description").value=cofes[index].description
 document.getElementById("cofe-price").value=cofes[index].price
 document.getElementById("cofe-select").value=cofes[index].images
}


handleDrawCofes()
let ordersTable=document.getElementById("ordersTable")
// function handleDrawOrders(){
//     let cofes=JSON.parse(localStorage.getItem("cofes"))
//     ordersTable.innerHTML=""
//     cofes.forEach((element, index)=> {
//         ordersTable.innerHTML+=`
//           <tr class="border-2  px-2 ">
//                                 <td class=" text-2xl border-2 px-2">${element.id}</td>
//                                   <td class=" text-2xl border-2 px-2"><img src="./images/${element.images}"></td>
//                                 <td class="text-2xl border-2  px-2">${element.name}</td>
//                                 <td class="text-2xl border-2  px-2">${element.price}</td>
//                                 <td class="text-2xl border-2  px-2">
//                                 <button onclick="handleEditCofe(${index})" class="border-2 px-4 bg-blue-400 rounded-xl">edit</button>
//                                  <button onclick="handleDeleteCofe(${index})" class="border-2 px-4 bg-red-400 rounded-xl">delete</button>
//                                 </td>
//                             </tr>
//         `
//     });
// }
