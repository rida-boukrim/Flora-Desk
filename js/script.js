let plantes = [];

async function getplantes() {
  try {
    const response = await fetch("./plantes.json");
    if (!response.ok) {
      throw new Error(`errore ${response.status}`);
    }
    const data = await response.json();
    return data.plants;
  } catch (erore) {
    console.log(erore);
  }
}

async function initialiser() {
  plantes = await getplantes();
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
    (total, plante) => total + plante.quantity * plante.price,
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
const search = document.getElementById("search");
const filtrage = document.getElementById("filter-categorie");
const triage = document.getElementById("trie-par");
    const formReset = document.getElementById("reset")
    const btnReset = document.getElementById("button-reset")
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
        filration();
        afficher(copy);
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
    id: "plt : " + Date.now(),
    name: plantNameField.value,
    category: planteCategorieField.value,
    exposition: expositionPlanteField.value,
    quantity: Number(quantityPlanteField.value),
    price: plantePriceField.value,
    image: planteImgFiels.value,
  };
  plantes.unshift(nouvelle);
  console.log(nouvelle);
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
if (
  !/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,49}$/.test(plantNameField.value) ||
  !/^\d{1,5}$/.test(quantityPlanteField.value) ||
  !/^\d{1,5}$/.test(plantePriceField.value) ||
  (planteImgFiels.value !== "" &&
    !/^https:\/\/\S{35,}$/.test(planteImgFiels.value))
) {
  return;
}
  if (idModification != null) {
    const planteModifier = plantes.find((p) => p.id === idModification);

    if (planteModifier) {
      planteModifier.category = planteCategorieField.value;
      planteModifier.price = plantePriceField.value;
      planteModifier.quantity = Number(quantityPlanteField.value);
      idModification = null;
      addButton.textContent = "Ajouter";
      formTitle.textContent = " Ajouter Une Plante";
      plantNameField.removeAttribute("disabled");
      planteImgFiels.removeAttribute("disabled");
      expositionPlanteField.removeAttribute("disabled");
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
function validation () {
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
    quantityPlanteField.style.border = "1px solid #8a998d";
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
}
validation()

const videErrore = document.getElementById("list-vide");
function triePar() {
  if (triage.value === "original") {
  afficher(copy);
  return;
}
  copy.sort((a, b) => {
    if (triage.value == "prixdecroisant") {
      return b.price - a.price;
    } else if (triage.value == "prixcroisant") {
      return a.price - b.price;
    } else if (triage.value == "quantitydecroisant") {
      return a.quantity - b.quantity;
    } else if (triage.value == "quantitycroisant") {
      return b.quantity - a.quantity;
    } else if (triage.value == "atoz") {
      return a.name.localeCompare(b.name);
    } else if (triage.value == "ztoa") {
      return b.name.localeCompare(a.name);
    }
  });
  afficher(copy);
}
  let copy = []
function filration() {
  let recherch = search.value.toLowerCase();
  let filtrageCategorie = filtrage.value;
   copy = plantes.filter((plante) => {
    let searching =
      plante.name.toLowerCase().includes(recherch) ||
      plante.scientificName.toLowerCase().includes(recherch);

    let categories =
      filtrageCategorie === "all" || plante.category === filtrageCategorie;

    return searching && categories;
  });
  triePar();
  if (copy.length == 0) {
    videErrore.removeAttribute("hidden");
  }else{
    videErrore.setAttribute("hidden","");
  }
  afficher(copy);
}
search.addEventListener("input", filration);
filtrage.addEventListener("change", filration);
triage.addEventListener("change", filration);
formReset.addEventListener("submit", (event) => {
  event.preventDefault();
});
btnReset.addEventListener("click",()=> {
formReset.reset()
afficher(plantes)
})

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
  plantNameField.removeAttribute("disabled");
  planteImgFiels.removeAttribute("disabled");
  expositionPlanteField.removeAttribute("disabled");
  imgErrore.textContent = "";
  planteImgFiels.style.border = "1px solid #8a998d";
  dialog.close();
});
const btn = document.getElementById("button-meteo");
const villeRechercher = document.getElementById("recherch");
const currentCity = document.getElementById("ville-corespandant");
const windSpeed = document.getElementById("wind");
const rain = document.getElementById("rain");
const temperature = document.getElementById("heat");
const villeIntrouvable = document.getElementById("introuvable");
const meteoDonne = document.getElementById("medeo-donne");
const cityUndefined = document.getElementById("city-undefined");
const loadMessage = document.getElementById("chargement-en-cours");
const conseille = document.getElementById("conseille")
const internetErrore = document.getElementById("connection-problem")
const wetherIcon = document.getElementById("wether-icon")
let temperaturee;
let windSpeede;
let presipitation;


async function getVille(city = "Safi") {
  try {
    const api = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    const response = await fetch(api);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(`error ${response.status}`);
    }
    console.log(data.results);

    let latitude = data.results[0].latitude;
    let logtitude = data.results[0].longitude;
    console.log(latitude);
    console.log(logtitude);
    await getWeather(latitude, logtitude);
    temperature.textContent = `${temperaturee} °C`;
    rain.textContent = `${presipitation} mm`;
    windSpeed.textContent = `${windSpeede}  km/h`;

    currentCity.textContent = `${data.results[0].country}/${data.results[0].name}`;
  } catch (error) {
    console.log("from error");

    cityUndefined.removeAttribute("hidden");
    loadMessage.setAttribute("hidden", "");
    conseille.setAttribute("hidden","")
  }
}
async function getWeather(latitude, longitude) {
  try{

      const apiWeather = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,precipitation,weather_code,wind_speed_10m`;
  const response = await fetch(apiWeather);
  if(!response.ok){
    throw new Error(`errore${response.status}`)
  }
  const data = await response.json();
  loadMessage.setAttribute("hidden", "");
  meteoDonne.style.visibility = "visible";
  currentCity.style.visibility = "visible";

  temperaturee = data.current.temperature_2m;
  if(temperaturee <= 10){
    conseille.textContent ="Froid : protéger les plantes sensibles et réduire l'arrosage." 
    wetherIcon.className = "fa-regular fa-snowflake "
    wetherIcon.style.color =("#B3CBE5")
wetherIcon.style.fontSize = "40px";
    
  }else if(temperaturee <= 25){
    console.log("bien");
    wetherIcon.className = "fa-solid fa-cloud-sun "
    wetherIcon.style.color =("#bfe3f2")
    
      conseille.textContent ="Conditions idéales : arrosage habituel."
  }else {
    conseille.textContent ="Forte chaleur : arroser tôt le matin ou le soir et surveiller l'hydratation."
    wetherIcon.className = "fa-solid fa-sun"
    wetherIcon.style.color =("#FBBF24")
  }
  presipitation = data.current.precipitation;
  windSpeede = data.current.wind_speed_10m;

  console.log("test", data.current);
  }catch(errore){
console.log("from errore2");
    meteoDonne.setAttribute("hidden","")
    internetErrore.removeAttribute("hidden")
      currentCity.style.visibility = "hidden";
      loadMessage.setAttribute("hidden","")
      conseille.setAttribute("hidden","")
    
    
  }

}

getVille();

btn.addEventListener("click", () => {
  if (villeRechercher.value == "") {
    console.log("vide");

    villeIntrouvable.removeAttribute("hidden");
      cityUndefined.setAttribute("hidden","");
    return;
  } else {
    loadMessage.removeAttribute("hidden");
    meteoDonne.style.visibility = "hidden";
    currentCity.style.visibility = "hidden";

    getVille(villeRechercher.value);
internetErrore.setAttribute("hidden","")
meteoDonne.removeAttribute("hidden")
    villeIntrouvable.setAttribute("hidden", "");
    cityUndefined.setAttribute("hidden", "");
    

  }
});

