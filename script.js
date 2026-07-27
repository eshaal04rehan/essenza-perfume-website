            // =========================
// ESSENZA PERFUMES
// SHOPPING CART - PART 1
// =========================

// Cart Array
let cart = [];

// Cart Elements
const cartCounter = document.getElementById("cart-count");
const cartPanel = document.getElementById("cart-panel");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Add to Cart Buttons
const cartButtons = document.querySelectorAll(".cart-btn");


// Add Product to Cart

cartButtons.forEach(button => {

    button.addEventListener("click", function(){

        const product = button.closest(".product");

        const productName = product.querySelector("h3").textContent;

        const productPrice = product.querySelector(".price").textContent;


        cart.push({

            name: productName,
            price: Number(productPrice.replace("$",""))

        });


        updateCart();


        button.textContent = "✓ Added";

        setTimeout(()=>{

            button.textContent = "Add to Cart";

        },1000);


    });

});
// =========================
// UPDATE CART DISPLAY
// PART 2
// =========================

function updateCart(){

    // Update Counter

    cartCounter.textContent = cart.length;


    // Empty Cart Check

    if(cart.length === 0){

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

        cartTotal.textContent = "0";

        return;

    }


    // Show Cart Items

    cartItems.innerHTML = "";


    let total = 0;


    cart.forEach((item,index)=>{


        total += item.price;


        cartItems.innerHTML += `

        <div class="cart-item">

            <div>
                <h4>${item.name}</h4>
                <p>$${item.price}</p>
            </div>


            <button onclick="removeItem(${index})">
                Remove
            </button>


        </div>

        `;


    });


    // Show Total

    cartTotal.textContent = total;


}


// Remove Product

function removeItem(index){

    cart.splice(index,1);

    updateCart();

}
// =========================
// CART OPEN / CLOSE
// PART 3
// =========================

// Cart Icon Click

const cartIcon = document.querySelector(".cart");


cartIcon.addEventListener("click", ()=>{

    cartPanel.classList.toggle("active");

});


// Checkout Button

const checkoutButton = document.getElementById("checkout-btn");


checkoutButton.addEventListener("click", ()=>{

    if(cart.length === 0){

        alert("Your cart is empty!");

    } else {

        cartPanel.classList.remove("active");

        document.querySelector("#checkout").scrollIntoView({

            behavior:"smooth"

        });

    }

});

// Navbar Shadow on Scroll

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,0.5)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


console.log("Welcome to Essenza Perfumes");