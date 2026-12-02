let plantes =[]
async function getplantes () {
const response = await fetch("./plantes.json")
if(!response.ok){
    throw new Error (`errore ${response.status}`)
}
const data = await response.json()
plantes = data.plants

return plantes

}
async function initialiser() {
    await getplantes()
    afficher()
    totaleUnites()
}
initialiser()




const referencesPlantes = document.getElementById("references")
const planteNumber = document.getElementById("totale-plantes")
const totale = document.getElementById("totale-price")

function totaleUnites () {
    const totalePlantes = plantes.reduce((total, plante) => total + plante.quantity, 0)
    const valeurStock = plantes.reduce((total, plante) => total + plante.price * plante.quantity, 0)
    const plantetypes = plantes.filter(elm => elm.quantity > 0).length
    
    

   planteNumber.textContent = totalePlantes + " plantes"
   totale.textContent = valeurStock +  " DH"
   referencesPlantes.textContent =plantetypes
}

const plantNameField = document.getElementById("planteName")
const planteCategorieField = document.getElementById("select-categorie")
const quantityPlanteField = document.getElementById("plante-quantity")
const expositionPlanteField = document.getElementById("plante-exposition")
const plantePriceField = document.getElementById("plant-price")
const planteImgFiels = document.getElementById("plant-img")
const addButton = document.getElementById("button-ajouter")
const addForm = document.getElementById("form-ajouter")
const nameErrore = document.getElementById("name-error")
const quantityErore = document.getElementById("quantity-errore")
const priceErrore = document.getElementById("price-errore")
const imgErrore = document.getElementById("img-errore")

const imagee = "./assets/images/imagee.jpg";

const liste = document.getElementById("card-container")
function afficher () {
    liste.replaceChildren()
    plantes.forEach((plante) => {
        const article = document.createElement("article")
        article.className ="articl"
        const image = document.createElement("img")
        image.className ="img"
        image.src = plante.image || imagee
        image.alt =plante.name
        
        const planteName = document.createElement("p")
        planteName.className ="commun-name"
        planteName.textContent =plante.name
        
        const PlantesNames = document.createElement("div")
        PlantesNames.className= "plante-names"

        const scientifiqueName = document.createElement("p")
        scientifiqueName.className ="plante-name"
        scientifiqueName.textContent = plante.scientificName
        const planteCategorie = document.createElement("p")
        planteCategorie.className ="plante-categorie"
        planteCategorie.textContent = plante.category
        const stockPrice = document.createElement("div")
        stockPrice.className = "stock-and-price"

        const plantePrice = document.createElement("p")
        plantePrice.className ="plante-price"
        plantePrice.textContent = "Prix" + "  " + plante.price + " DH"
        const planteStock = document.createElement("p")
        planteStock.className ="plante-stock"
        planteStock.textContent = "stock" + " " + plante.quantity
        const stockCritick = document.createElement("p")
        stockCritick.className = "stock-critick"
        stockCritick.textContent = "critick stock"
        stockCritick.setAttribute("hidden","")
        if(plante.quantity <= 5){
            stockCritick.removeAttribute("hidden")
        }
        const buttons = document.createElement("div")
        buttons.className ="buttons"
        const btnModifier = document.createElement("button")
        btnModifier.className ="modifier-button"
        btnModifier.type ="button"
        btnModifier.textContent ="Modifier"
        const btnSupprime = document.createElement("button")
        btnSupprime.className ="supprimer-button"
        btnSupprime.type ="button"
        btnSupprime.textContent ="Supprimer"
 
        btnSupprime.addEventListener("click",()=>{
                   if(confirm (`Supprime ${plante.name}`)){

                     plantes = plantes.filter((elem) =>  elem.id !== plante.id )
                   console.log(plante.id);
           afficher()
           totaleUnites()
                    }else{
                        return
                    }

        })
  


        PlantesNames.append(scientifiqueName,planteCategorie)
        stockPrice.append(plantePrice,planteStock,stockCritick)
        buttons.append(btnModifier,btnSupprime)
        article.append(image,planteName,PlantesNames,stockPrice,buttons)
        liste.append(article)
    
    })
}
function ajouter () {
    const nouvelle = {
        id:plantes.length + 1,
        name:plantNameField.value,
        category:planteCategorieField.value,
        exposition:expositionPlanteField.value,
        quantity: Number(quantityPlanteField.value),
        price:plantePriceField.value,
        image:planteImgFiels.value
    }
    plantes.unshift(nouvelle)
    console.log(nouvelle);
    
}

addForm.addEventListener("submit",(e) => {
    e.preventDefault()
    if(plantNameField.value === "" ){
nameErrore.textContent ="champ required"

    }
    if(quantityPlanteField.value === "" ){
quantityErore.textContent ="champ required"

    }
    if(plantePriceField.value === "" ){
priceErrore.textContent ="champ required"
        return
    }
imgErrore.textContent =""

        ajouter()
        totaleUnites()
        afficher() 


    addForm.reset() 


})
plantNameField.addEventListener("input",() => {
    nameErrore.textContent =""
     if(!/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,49}$/.test(plantNameField.value)){
        
         nameErrore.textContent = " le nom doit contenir uniquement des letres (2 minimume)"
         return
    }else {
        
nameErrore.textContent = ""
    }
})
quantityPlanteField.addEventListener("input" , () =>{
quantityErore.textContent =""
    if(!/^\d{1,5}$/.test(quantityPlanteField.value)){
        quantityErore.textContent ="La quantité doit contenir uniquement des chiffres (5 maximum) "
    } else {
        quantityErore.textContent =""
    }
})
plantePriceField.addEventListener("input" , () =>{
priceErrore.textContent =""
    if(!/^\d{1,5}$/.test(plantePriceField.value)){
        priceErrore.textContent ="Entrez uniquement des chiffres (5 maximum) "
    } else {
       priceErrore.textContent =""
    }
})

planteImgFiels.addEventListener("input",() => {
    if(!/^https:\/\/\S{12,}$/.test(planteImgFiels.value)){
        imgErrore.textContent ="entrer a valide url"
    } else {
        imgErrore.textContent =""
    }
})






































const dialog = document.getElementById("dialog")
const openButton = document.getElementById("open-dialog") 
const closeButton = document.getElementById("close-dialog")
openButton.addEventListener("click", () =>  {
    dialog.showModal()
})
closeButton.addEventListener("click",()=> {
    nameErrore.textContent = ""
    quantityErore.textContent =""
    priceErrore.textContent =""
    dialog.close()
})