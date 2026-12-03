let plantes = [];
async function getplantes() {
  const response = await fetch("./plantes.json");
  if (!response.ok) {
    throw new Error(`errore ${response.status}`);
  }
  const data = await response.json();
  plantes = data.plants;

  return plantes;
}
async function initialiser() {
  await getplantes();
  afficher(plantes);
  totaleUnites();
  getCategories();
}
initialiser();

const referencesPlantes = document.getElementById("references");
const planteNumber = document.getElementById("totale-plantes");
const totale = document.getElementById("totale-price");
const criticaleStock = document.getElementById("plante-stock-critick");

function totaleUnites() {
  const totalePlantes = plantes.reduce(
    (total, plante) => total + plante.quantity,
    0,
  );
  const valeurStock = plantes.reduce(
    (total, plante) => total + plante.price * plante.quantity,
    0,
  );
  const plantetypes = plantes.filter((elm) => elm.quantity > 0).length;
  const criticale = plantes.filter((elem) => elem.quantity <= 5).length;

  planteNumber.textContent = totalePlantes + " plantes";
  totale.textContent = valeurStock + " DH";
  referencesPlantes.textContent = plantetypes;
  criticaleStock.textContent = criticale;
}

const plantNameField = document.getElementById("planteName");
const planteCategorieField = document.getElementById("select-categorie");
const quantityPlanteField = document.getElementById("plante-quantity");
const expositionPlanteField = document.getElementById("plante-exposition");
const plantePriceField = document.getElementById("plant-price");
const planteImgFiels = document.getElementById("plant-img");
const addButton = document.getElementById("button-ajouter");
const addForm = document.getElementById("form-ajouter");
const formTitle = document.getElementById("title-form");
const search = document.getElementById("search")
const filtrage = document.getElementById("filter-categorie")
const triage = document.getElementById("trie-par")


const nameErrore = document.getElementById("name-error");
const quantityErore = document.getElementById("quantity-errore");
const priceErrore = document.getElementById("price-errore");
const imgErrore = document.getElementById("img-errore");

const imagee = "./assets/images/imagee.jpg";

function getCategories() {
  let categories = [];
  let exposition = [];

  plantes.forEach((plant) => {
    if (!categories.includes(plant.category)) {
      categories.push(plant.category);
    } else if (!exposition.includes(plant.exposition)) {
      exposition.push(plant.exposition);
    }
  });
  categories.forEach((elem) => {
    const opt = document.createElement("option");
    opt.append(elem);
    planteCategorieField.append(opt);
  });
  exposition.forEach((element) => {
    const option = document.createElement("option");
    option.append(element);
    expositionPlanteField.append(option);
  });
}

const liste = document.getElementById("card-container");

let idModification = null;
function afficher(data) {
  liste.replaceChildren();
 data.forEach((plante) => {
    const article = document.createElement("article");
    article.className = "articl";
    const image = document.createElement("img");
    image.className = "img";
    image.src = plante.image || imagee;
    image.alt = plante.name;

    const planteName = document.createElement("p");
    planteName.className = "commun-name";
    planteName.textContent = plante.name;

    const PlantesNames = document.createElement("div");
    PlantesNames.className = "plante-names";

    const scientifiqueName = document.createElement("p");
    scientifiqueName.className = "plante-name";
    scientifiqueName.textContent = plante.scientificName;
    const planteCategorie = document.createElement("p");
    planteCategorie.className = "plante-categorie";
    planteCategorie.textContent = plante.category;
    const stockPrice = document.createElement("div");
    stockPrice.className = "stock-and-price";

    const plantePrice = document.createElement("p");
    plantePrice.className = "plante-price";
    plantePrice.textContent = "Prix" + "  " + plante.price + " DH";
    const planteStock = document.createElement("p");
    planteStock.className = "plante-stock";
    planteStock.textContent = "stock" + " " + plante.quantity;
    const stockCritick = document.createElement("p");
    stockCritick.className = "stock-critick";
    stockCritick.textContent = " stock critick";
    stockCritick.setAttribute("hidden", "");
    if (plante.quantity <= 5) {
      stockCritick.removeAttribute("hidden");
    }
    const buttons = document.createElement("div");
    buttons.className = "buttons";
    const btnModifier = document.createElement("button");
    btnModifier.className = "modifier-button";
    btnModifier.type = "button";
    btnModifier.textContent = "Modifier";
    btnModifier.addEventListener("click", () => {
      dialog.showModal();
      idModification = plante.id;

      plantNameField.value = plante.name;
      plantNameField.setAttribute("disabled", "");
      planteCategorieField.value = plante.category;
      quantityPlanteField.value = plante.quantity;
      plantePriceField.value = plante.price;
      planteImgFiels.value = plante.image;
      planteImgFiels.setAttribute("disabled", "");
      expositionPlanteField.value = plante.exposition;
      expositionPlanteField.setAttribute("disabled", "");

      addButton.textContent = "Modifier";
      formTitle.textContent = " Modifier Une Plante";
    });
    const btnSupprime = document.createElement("button");
    btnSupprime.className = "supprimer-button";
    btnSupprime.type = "button";
    btnSupprime.textContent = "Supprimer";

    btnSupprime.addEventListener("click", () => {
      if (confirm(`Supprime ${plante.name}`)) {
        plantes = plantes.filter((elem) => elem.id !== plante.id);
        afficher(plantes);
        totaleUnites();
      }

    });

    PlantesNames.append(scientifiqueName, planteCategorie);
    stockPrice.append(plantePrice, planteStock, stockCritick);
    buttons.append(btnModifier, btnSupprime);
    article.append(image, planteName, PlantesNames, stockPrice, buttons);
    liste.append(article);
  });
}
function ajouter() {
  const nouvelle = {
    id: plantes.length + 1,
    name: plantNameField.value,
    category: planteCategorieField.value,
    exposition: expositionPlanteField.value,
    quantity: Number(quantityPlanteField.value) ,
    price: plantePriceField.value,
    image: planteImgFiels.value,
  };
  plantes.unshift(nouvelle);
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (plantNameField.value === "") {
    nameErrore.textContent = "champ required";
    plantNameField.style.border = "1px solid red";
  }
  if (quantityPlanteField.value === "") {
    quantityErore.textContent = "champ required";
    quantityPlanteField.style.border = "1px solid red";
  }
  if (plantePriceField.value === "") {
    priceErrore.textContent = "champ required";
    plantePriceField.style.border = "1px solid red";
    return;
  }
  imgErrore.textContent = "";

  if (idModification != null) {
    const planteModifier = plantes.find((p) => p.id === idModification);

    if (planteModifier) {
      planteModifier.category = planteCategorieField.value;
      planteModifier.price = plantePriceField.value;
      planteModifier.quantity = Number(quantityPlanteField.value);
      idModification = null;
              addButton.textContent = "Ajouter";
      formTitle.textContent = " Ajouter Une Plante";
            plantNameField.removeAttribute("disabled")
      planteImgFiels.removeAttribute("disabled")
      expositionPlanteField.removeAttribute("disabled")
      dialog.close();
    }
  } else {
    ajouter();
  }

  totaleUnites();
  afficher(plantes);
  dialog.close();

  addForm.reset();
});
plantNameField.addEventListener("input", () => {
  nameErrore.textContent = "";
  if (!/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,49}$/.test(plantNameField.value)) {
    nameErrore.textContent =
      " le nom doit contenir uniquement des letres (2 minimume)";
    plantNameField.style.border = "1px solid red";
    return;
  } else {
    nameErrore.textContent = "";
      plantNameField.style.border = "1px solid #8a998d";
  }
});
quantityPlanteField.addEventListener("input", () => {
  quantityErore.textContent = "";
  if (!/^\d{1,5}$/.test(quantityPlanteField.value)) {
    quantityErore.textContent =
      "La quantité doit contenir uniquement des chiffres (5 maximum) ";
    quantityPlanteField.style.border = "1px solid red";
  } else {
    quantityErore.textContent = "";
      quantityPlanteField.style.border = "1px solid #8a998d"
  }
});
plantePriceField.addEventListener("input", () => {
  priceErrore.textContent = "";
  if (!/^\d{1,5}$/.test(plantePriceField.value)) {
    priceErrore.textContent = "Entrez uniquement des chiffres (5 maximum) ";
    plantePriceField.style.border = "1px solid red";
  } else {
    priceErrore.textContent = "";
      plantePriceField.style.border = "1px solid #8a998d";
  }
});

planteImgFiels.addEventListener("input", () => {
  if (!/^https:\/\/\S{12,}$/.test(planteImgFiels.value)) {
    imgErrore.textContent = "entrer a valide url";
    planteImgFiels.style.border = "1px solid red";
  } else {
    imgErrore.textContent = "";
   planteImgFiels.style.border = "1px solid #8a998d";
    
  }
});

function triePar () {
    plantes.sort((a,b) => {
        if(triage.value == "prixdecroisant"){

            return a.price -b.price

        }else if (triage.value == "prixcroisant"){
            return b.price - a.price
        }else if(triage.value == "quantitydecroisant"){
            return a.quantity - b.quantity
        }else if(triage.value == "quantitycroisant"){
            return b.quantity - a.quantity 
        }else if(triage.value == "atoz"){
            return a.name.localeCompare(b.name);
        }else if(triage.value == "ztoa"){
            return b.name.localeCompare(a.name);
        }
        


    })
    afficher(plantes)
}
function filration () {
    let recherch = search.value.toLowerCase()
    let filtrageCategorie = filtrage.value
let copy = plantes.filter((plante )=> {
   let searching = plante.name.toLowerCase().includes(recherch) ||
     plante.scientificName.toLowerCase().includes(recherch)
     
 let categories = plante.category == "" || plante.category === (filtrageCategorie)

 
return searching && categories

})
triePar()
afficher(copy)
if(filtrageCategorie == "all"){
    afficher(plantes)
}

}
search.addEventListener("input", filration)
filtrage.addEventListener("change",filration)
triage.addEventListener("change", filration)


const dialog = document.getElementById("dialog");
const openButton = document.getElementById("open-dialog");
const closeButton = document.getElementById("close-dialog");
openButton.addEventListener("click", () => {
  dialog.showModal();
});
closeButton.addEventListener("click", () => {
  nameErrore.textContent = "";
  quantityErore.textContent = "";
  priceErrore.textContent = "";
  plantePriceField.style.border = "1px solid #8a998d";
  quantityPlanteField.style.border = "1px solid #8a998d";
  plantNameField.style.border = "1px solid #8a998d";
  addForm.reset();
        addButton.textContent = "Ajouter";
      formTitle.textContent = " Ajouter Une Plante";
      idModification = null;
      plantNameField.removeAttribute("disabled")
      planteImgFiels.removeAttribute("disabled")
      expositionPlanteField.removeAttribute("disabled")
         imgErrore.textContent = "";
   planteImgFiels.style.border = "1px solid #8a998d";
  dialog.close();
});
