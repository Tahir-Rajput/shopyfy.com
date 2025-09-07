const products = [
  {
    id: 1,
    name: "Smart multiTask Watch! ",
    img: "images/watch1.png",
    price: "88",
    desc: "Best deal online on Smart Watch. Stylish design with modern features."
  },
  {
    id: 2,
    name: "Luxury Watch ",
    img: "images/watch2.png",
    price: "135",
    desc: "Best deal for Smart Watch. Perfect for fitness tracking and daily use."
  },
  {
    id: 3,
    name: "Android Mobile",
    img: "images/mobile.png",
    price: "210",
    desc: "Best deal online on Android Mobile. Smooth performance with sleek design."
  },
  {
    id: 4,
    name: "Rolex black watch",
    img: "images/watch1.avif",
    price: "196",
    desc: "Best deal on water proof watch. Lightweight and powerful for work and play."
  }
];

const sliderDiv = document.querySelector(".slider");

function loadSlider() {
  sliderDiv.innerHTML = `<div class="slider-track"></div>`;
  const track = sliderDiv.querySelector(".slider-track");

  products.forEach((item) => {
    track.innerHTML += `
      <div class="slide">
        <div class="slider-content">
          <h4>${item.desc}</h4>
          <h1>${item.name}</h1>
          <p>Upto 20% OFF</p>
          <p class="price"> $${item.price}</p>
        </div>
        <div class="slider-img">
          <img src="${item.img}" alt="">
        </div>
      </div>
    `;
  });
}

loadSlider();

let currentSlide = 0;
const track = document.querySelector(".slider-track");

function moveSlider() {
  currentSlide++;

  if (currentSlide >= products.length) {
    currentSlide = 0;
  }

  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

setInterval(moveSlider, 2000);

const showLoginForm = document.querySelector(".right")
const formDiv = document.querySelector(".form")
const removeBtn = document.querySelector(".remove-form")

showLoginForm.addEventListener("click", () => {
  formDiv.classList.add("show")
})
removeBtn.addEventListener("click", () => {
  formDiv.classList.remove("show")
})

let products2 = [];
let cart = [];

const mobileDiv = document.querySelector(".mobile-contaner");
const viewBtn = document.querySelector(".view-btn");
const cartDiv = document.querySelector(".cart");
const addingCart = document.querySelector(".addingCart")

addingCart.addEventListener("click", () => {
  console.log("Hi")
  cartDiv.classList.add("show")
})


async function getItems() {
  const response = await fetch(`https://fakestoreapi.com/products`);
  const data = await response.json();
  products2 = data;

  render(products2.slice(0, 8));
}


function render(list) {
  mobileDiv.innerHTML = list.map(item => `
    <div class="mobile-item" onclick="addToCart(${item.id})">
      <div class="mobile-img">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <h5>${item.title}</h5>
      <p>$${item.price}</p>
    </div>
  `).join("");

  viewBtn.addEventListener("click", () => {
    render(products2.slice(0, 12))
    viewBtn.style.display = "none"
  })
}


function addToCart(id) {
  const item = products2.find(p => p.id === id);
  if (!cart.find(c => c.id === id)) {
    cart.push(item);
  }
  renderCart();
}


getItems();

function renderCart() {
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Cart is empty</p>";
    return;
  }

  cartDiv.innerHTML = `
  <p class = "cart-heading">My Cart</p>
    <button class="clear-cart"><i class="fa-solid fa-xmark"></i></button>
    ${cart.map(item => `
      <div class="cart-item">
     
        <img src="${item.image}" width="50">
        <span>${item.title.slice(0, 20)}</span> 
        <p>$${item.price}</p>
      </div>
    `).join("")}
  `;

  document.querySelector(".clear-cart").addEventListener("click", () => {
    cart = [];
    renderCart();
    cartDiv.style.display = "none"
  });

}
addingCart.addEventListener("click", () => {
  console.log("Hi")
  cartDiv.classList.toggle("showCart")
})


const loginBtn = document.querySelector(".login-btn")
const inputName = document.querySelector(".inputName")
const inputlastName = document.querySelector(".inputlastName")
const inputEmail = document.querySelector(".inputEmail")
const form = document.querySelector(".form-content")


loginBtn.addEventListener("click", () => {
  if (inputName.value === "" || inputlastName.value === "" || inputEmail.value === "") {
    const para = document.createElement("p")
    para.style.color = "rgb(179, 37, 37)"
    para.textContent = "Kindly fill your form!"

    form.appendChild(para)
    setTimeout(() => {
      para.remove()
    }, 2000)
  }
  else {
    const para = document.createElement("p")
    para.style.color = "green"
    para.textContent = "Form submitted successfully!"

    form.appendChild(para)

    setTimeout(() => {
      para.remove()
    }, 2000)
  }
  inputName.value = ""
  inputlastName.value = ""
  inputEmail.value = ""
})


// Fruits section

const dailyEssentials = [
  {
    id: 1,
    title: "Daily Essentials",
    image: "images/daily.avif",
    offer: "UP to 40% OFF"
  },
  {
    id: 2,
    title: "Vegetables",
    image: "images/vegetables.avif",
    offer: "UP to 33% OFF"
  },
  {
    id: 3,
    title: "Fruits",
    image: "images/fruits.avif",
    offer: "UP to 45% OFF"
  },
  {
    id: 4,
    title: "Strawberry",
    image: "images/strawbery.avif",
    offer: "UP to 50% OFF"
  },
  {
    id: 5,
    title: "Mango",
    image: "images/mango.avif",
    offer: "UP to 66% OFF"
  },
  {
    id: 6,
    title: "Cherry",
    image: "images/cherry.avif",
    offer: "UP to 52% OFF"
  },
  {
    id: 7,
    title: "Banana",
    image: "images/banana.avif",
    offer: "UP to 40% OFF"
  },
  {
    id: 8,
    title: "Apples",
    image: "images/apples.avif",
    offer: "UP to 10% OFF"
  },
  {
    id: 9,
    title: "Carrots",
    image: "images/carrots.avif",
    offer: "UP to 28% OFF"
  },
  {
    id: 10,
    title: "Mix-Fruits",
    image: "images/mix.avif",
    offer: "UP to 100% OFF"
  },
  {
    id: 8,
    title: "Oranges",
    image: "images/orange.avif",
    offer: "UP to 33% OFF"
  },
];

const categorieslist = document.querySelector(".categories-list")
const categoryBtn = document.querySelector(".category-Btn")
// const cartDiv = document.querySelector(".cart");


function displayFruits(list){
   categorieslist.innerHTML =  list.map(item => `
        <div class="essential-items">
            <div class="img">
                <img  src="${item.image}" alt="">
            </div>
            <h5>${item.title}</h5>
            <p>${item.offer}</p>
         </div>
       `
   ).join("")
}

displayFruits(dailyEssentials.slice(0,5))

categoryBtn.addEventListener("click",()=>{
 displayFruits(dailyEssentials)

 categoryBtn.style.display = "none"
})



const btnstyling = document.querySelectorAll(".list-items button")

btnstyling.forEach((btn)=>{
  btn.addEventListener("click",()=>{
    btnstyling.forEach(b => b.classList.remove("active"))

    btn.classList.add("active")
  })
})


let allProducts = [...products2, ...dailyEssentials];


const searchBox = document.querySelector(".search-input")
const resultDiv = document.querySelector(".search-results")

function showResult(list){
  if(list.length === ""){
    resultDiv.innerHTML = `<p>No items found</p>`
    return
  }


resultDiv.innerHTML = list.map(item =>`
  <div class="result-item">
      <img src="${item.image}" width="40">
      <span>${item.title}</span>
      <p>$${item.price ?? "N/A"}</p>
    </div>
  `).join("")

}

// searchBox.addEventListener("input",(e)=>{
//   const value = e.target.value.toLowerCase()
//   const filtered = allProducts.filter(item => item.title.toLowerCase().includes(value)
  
// )
// showResult(filtered)
// })

