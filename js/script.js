let plantes =[]
async function getplantes () {
const response = await fetch("./plantes.json")
if(!response.ok){
    throw new Error (`errore ${response.status}`)
}
const data = await response.json()
plantes = data.plants
console.log(plantes);

return plantes

}
async function initialiser() {
    await getplantes()
    totaleUnites()
    afficher()
}
initialiser()




const referencesPlantes = document.getElementById("references")
const planteNumber = document.getElementById("totale-plantes")
const totale = document.getElementById("totale-price")

function totaleUnites () {
    const totalePlantes = plantes.reduce((total, plante) => total + plante.quantity, 0)
    const valeurStock = plantes.reduce((total, plante) => total + plante.price, 0)
    const planteTypes = plantes.reduce((total) => total + 1, 0)

   planteNumber.textContent = totalePlantes + " plantes"
   totale.textContent = valeurStock +  " DH"
   referencesPlantes.textContent = planteTypes
}


const liste = document.getElementById("card-container")
function afficher () {
    plantes.forEach((plante) => {
        const article = document.createElement("article")
        article.className ="articl"
        const image = document.createElement("img")
        image.className ="img"
        image.src = plante.image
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


        PlantesNames.append(scientifiqueName,planteCategorie)
        stockPrice.append(plantePrice,planteStock,stockCritick)
        buttons.append(btnModifier,btnSupprime)
        article.append(image,planteName,PlantesNames,stockPrice,buttons)
        liste.append(article)
       
        
    
    
    })
}











































const dialog = document.getElementById("dialog")
const openButton = document.getElementById("open-dialog") 
const closeButton = document.getElementById("close-dialog")
openButton.addEventListener("click", () =>  {
    dialog.showModal()
})
closeButton.addEventListener("click",()=> {
    dialog.close()
})