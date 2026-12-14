let cart = [];
let customer = null;

const productList = document.getElementById("productList");

perfumes.forEach((perfume,index) => {
  productList.innerHTML += `
    <div class="product">
      <img src="${perfume.image}" alt="${perfume.name}"
           onerror="this.src='https://placehold.co/600x600/17130d/d6b36a?text=Lency+Perfumes'">
      <div class="product-info">
        <h3>${perfume.name}</h3>
        <p>Luxury fragrance | Premium collection</p>
        <div class="price">GH₵${perfume.price.toLocaleString("en-GH")}</div>
        <button class="gold-btn" onclick="addToCart(${index})">
          ADD TO CART
        </button>
      </div>
    </div>
  `;
});

function saveAccount() {
  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();

  if(!name || !email || !phone) {
    alert("Please complete all account details.");
    return;
  }

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Please enter a valid email.");
    return;
  }

  customer = {name,email,phone};

  document.getElementById("accountMessage").innerText =
    "Welcome to Lency Perfumes, " + name + "!";

  localStorage.setItem("lencyCustomer",JSON.stringify(customer));
}

function addToCart(index) {
  const found = cart.find(item => item.name === perfumes[index].name);

  if(found) {
    found.quantity++;
  } else {
    cart.push({...perfumes[index],quantity:1});
  }

  updateCart();
}

function changeQuantity(index,amount) {
  cart[index].quantity += amount;

  if(cart[index].quantity <= 0) {
    cart.splice(index,1);
  }

  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const totalElement = document.getElementById("total");

  let total = 0;
  let count = 0;

  if(cart.length === 0) {
    cartItems.innerHTML = "Your cart is empty.";
  } else {
    cartItems.innerHTML = cart.map((item,index) => {
      total += item.price * item.quantity;
      count += item.quantity;

      return `
        <div class="cart-line">
          <div>
            <strong>${item.name}</strong><br>
            GH₵${item.price.toLocaleString("en-GH")}
            × ${item.quantity}
          </div>
          <div>
            <button onclick="changeQuantity(${index},-1)">−</button>
            ${item.quantity}
            <button onclick="changeQuantity(${index},1)"
              style="color:#d6b36a">+</button>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cartCount").innerText = count;
  totalElement.innerText = "Total: GH₵" +
    total.toLocaleString("en-GH");
}

function checkout() {
  if(cart.length === 0) {
    alert("Please add a perfume to your cart first.");
    return;
  }

  if(!customer) {
    alert("Please create your customer account first.");
    document.getElementById("account").scrollIntoView();
    return;
  }

  const address =
    document.getElementById("deliveryAddress").value.trim();

  if(!address) {
    alert("Please enter your delivery location.");
    return;
  }

  let message = "✨ *NEW ORDER - LENCY PERFUMES* ✨\n\n";

  message += "*CUSTOMER DETAILS*\n";
  message += "Name: " + customer.name + "\n";
  message += "Email: " + customer.email + "\n";
  message += "Phone: " + customer.phone + "\n";
  message += "Delivery: " + address + "\n\n";

  message += "*ORDER DETAILS*\n";

  let total = 0;

  cart.forEach(item => {
    message += item.name + " x " + item.quantity +
      " = GH₵" + (item.price * item.quantity) + "\n";

    total += item.price * item.quantity;
  });

  message += "\n*TOTAL: GH₵" + total + "*\n\n";
  message += "Please confirm availability and payment details.";
  message += "\n\nThank you for choosing Lency Perfumes!";

  const whatsappURL =
    "https://wa.me/233592191684?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL,"_blank");
}

// Restore customer details on this browser
const savedCustomer = localStorage.getItem("lencyCustomer");

if(savedCustomer) {
  customer = JSON.parse(savedCustomer);
  document.getElementById("customerName").value = customer.name;
  document.getElementById("customerEmail").value = customer.email;
  document.getElementById("customerPhone").value = customer.phone;
  document.getElementById("accountMessage").innerText =
    "Welcome back, " + customer.name + "!";
}

updateCart();



4