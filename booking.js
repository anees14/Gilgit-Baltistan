let tripCreate = document.querySelector('.tripCreate');
let BookingForm = document.querySelector('.BookingForm');
let close = document.querySelector('.formNav span');
let Home = document.querySelector('#home');

// ✅ All inputs (submit excluded)
let inputs = document.querySelectorAll(".BookingForm input:not([type='submit'])"); 
let FormSubmit = document.querySelector("form");
let CardContainer = document.querySelector(".CardContainer");
let Text = document.querySelector(".text");

// Custom Modal
let customAlertModal = document.querySelector('#customAlertModal');
let modalOkBtn = document.querySelector('#modalOkBtn');
let closeButton = document.querySelector('.closeBtn');

function showAlertUI() {
    customAlertModal.style.display = 'block';
}

// Home.addEventListener('click', () => {
//     window.location.href = "index.html";
// });
if (modalOkBtn) {
    modalOkBtn.onclick = function () {
        customAlertModal.style.display = 'none';
    };
}

if (closeButton) {
    closeButton.onclick = function () {
        customAlertModal.style.display = 'none';
    };
}

// Open booking form
tripCreate.addEventListener('click', () => {
    BookingForm.style.right = "0";
});

// Close booking form
close.addEventListener('click', () => {
    BookingForm.style.right = "-100%";
});

// Home button


FormSubmit.addEventListener("submit", (e) => {
    e.preventDefault();

    // ✅ Check empty fields
    let isEmpty = false;
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === "") {
            isEmpty = true;
            break;
        }
    }

    if (isEmpty) {
        showAlertUI();
        return;
    }

    Text.style.display = "none";

    // ✅ Data
    let firstName = inputs[0].value.trim();
    let lastName = inputs[1].value.trim();
    let email = inputs[2].value.trim();
    let phone = inputs[3].value.trim();
    let destination = inputs[4].value.trim();
    let numPeople = parseInt(inputs[5].value);
    let numDays = parseInt(inputs[6].value);
    let numRooms = parseInt(inputs[7].value);
    let departureDate = inputs[8].value;

    // ✅ Image map
    let imageMap = {
        "hunza": "./assets/images/hunza.jpg",
        "astore": "./assets/images/Deosai.jpg",
        "skardu": "./assets/images/skardu.jpg",
        "hopar": "./assets/images/Hopar.jpg",
        "minimarg": "./assets/images/minimarg.jpg",
        "deosai": "./assets/images/Deosai.jpg",
        "chunda valley": "./assets/images/chanda.jpg",
        "k2 basecamp": "./assets/images/Deosai.jpg",
        "nangaparbat basecamp": "./assets/images/Deosai.jpg",
        "fairy meadows": "./assets/images/national.jpg"
    };

    let destinationKey = destination.toLowerCase();
    let imagePath = imageMap[destinationKey] || "./assets/images/Hopar.jpg";

    // ✅ Price per person
    let pricePerPerson;

    if (destinationKey === "hunza".toLocaleUpperCase()) {
        pricePerPerson = 26000;
    }
    else if (destinationKey === "skardu".toLocaleUpperCase()) {
        pricePerPerson = 35000;
    }
    else if (destinationKey === "Astore".toLocaleUpperCase()) {
        pricePerPerson = 30000;
    }
    else if (destinationKey === "fairy meadows".toLocaleUpperCase()) {
        pricePerPerson = 32000;
    }
    else if (destinationKey === "hopar".toLocaleUpperCase()) {
        pricePerPerson = 35000;
    }
   
    else if (destinationKey === "Gilgit".toLocaleUpperCase()) {
        pricePerPerson = 25000;
    }
    else if (destinationKey === "deosai".toLocaleUpperCase()) {
        pricePerPerson = 36000;
    }
    else if (destinationKey === "chunda valley".toLocaleUpperCase()) {
        pricePerPerson = 37000;
    }
    else if (destinationKey === "k2 basecamp".toLocaleUpperCase()) {
        pricePerPerson = 50000;
    }
    else if (destinationKey === "nangaparbat basecamp".toLocaleUpperCase()) {
        pricePerPerson = 40000;
    }
    else {
        pricePerPerson = 22000;
    }

    // ✅ Calculation
    let roomPrice = 2000;

    let destinationCost = pricePerPerson * numPeople ; //37000 * 1 * 12
    let roomCost = roomPrice * numRooms * numDays; // 2000 * 1 * 12

    let totalCost = destinationCost + roomCost;

    // ✅ Month check
    let month = new Date(departureDate).getMonth() + 1;

    // Peak season
    if (month == 6 || month == 7 || month == 8) {
        totalCost += totalCost * 0.20;
    }

    // Off season
    else if (month == 12 || month == 1 || month == 2) {
        totalCost -= totalCost * 0.10;
    }
console.log(totalCost)
    // ✅ Card Create
    let Card = `
<div class="travel-card">
<div class="card-image">
<img src="${imagePath}" alt="${destination}">
<span class="place-tag">${destination}</span>
</div>

<div class="card-content">
<i class="ri-more-2-line"></i>
 <div class="booking-actions">
  <ul>
    <li class="edit">
      <button class="edit-btn">Edit</button>
    </li>
    <li  class="details">
      <button class="details-btn">Details</button>
    </li>
    <li  class="delete">
      <button class="delete-btn">Delete</button>
    </li>
    <li  class="edit">
      <button class="share-btn">Share</button>
    </li>
  </ul>
</div>
         <h2>Trip Booking Details</h2>
            <div class="details-grid">
                <p><span>Name:</span> ${firstName} ${lastName}</p>
                <p><span>Destination:</span> ${destination}</p>
                <p><span>People:</span> ${numPeople}</p>
                <p><span>Email:</span> ${email}</p>
                <p><span>Rooms:</span> ${numRooms}</p>
                <p><span>Phone:</span> ${phone}</p>
                <p><span>Days:</span> ${numDays}</p>
                <p><span>Departure:</span> ${departureDate}</p>
            </div>

            <div class="cost-box">
                Total Cost: <span>PKR ${totalCost.toFixed(0)}</span>
            </div>
        </div>
    </div>
    `;

    CardContainer.innerHTML += Card;

    // ✅ Reset form
    inputs.forEach((elem) => {
        elem.value = "";
    });
let TravelIcon = document.querySelector(".travel-card i")
let TravelCard = document.querySelector(".travel-card")
let deleteCard = document.querySelector(".delete")
let editCard = document.querySelector(".edit")
let BookingAction = document.querySelector(".booking-actions")
TravelIcon.addEventListener('click' , ()=>{
     if (BookingAction.style.display === "block") {
        BookingAction.style.display = "none";   // hide
    } 
    else {
        BookingAction.style.display = "block";  // show
    }
})
deleteCard.addEventListener('click',()=>{
 TravelCard.remove()
})
editCard.addEventListener('click', ()=>{
    BookingForm.style.right = "0";
})

    // Close form
    BookingForm.style.right = "-100%";
});

let  navheadMenu = document.querySelector(".navheadMenu") 
let  menu = document.querySelector(".menu ") 
let  cancel = document.querySelector(".cancel") 
let nav = document.querySelector(".nav")
let body = document.querySelector("body")
let navheadMenuA = document.querySelector(".navheadMenu a h3")

menu.addEventListener('click', ()=>{
  navheadMenu.style.opacity = 1;
  navheadMenu.style.display = "flex";
  cancel.style.display="initial"
  cancel.style.color="white;"
  menu.style.display = "none"
  nav.style.background = "#65c168";
  nav.style.color = "white"
  body.style.overflow="hidden"
   navheadMenu.classList.add("active");
})
cancel.addEventListener('click', ()=>{
  navheadMenu.style.opacity = 0;
  cancel.style.display="none"
   navheadMenu.style.display = "none";
  menu.style.display = "initial"
    nav.style.background = "none"
    nav.style.color = "black"
      body.style.overflow="scroll"
       cancel.style.color="white";
         navheadMenu.classList.remove("active");


})
navheadMenuA.addEventListener('click', ()=>{
  navheadMenu.style.opacity = 0;
  cancel.style.display="none"
  menu.style.display = "initial"
    nav.style.background = "none"
      body.style.overflow="scroll"
})


let Gilgit = document.querySelector(".nav h1")
Gilgit.addEventListener('click',()=>{
    window.location.href = "index.html"
})