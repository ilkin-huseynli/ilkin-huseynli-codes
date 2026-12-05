// ==========================================
// SEBET SEHIFESI
// ==========================================

// Elementleri id-sine gore tapiriq
const cartList = document.getElementById("cart-list");
const cartSummary = document.getElementById("cart-summary");
const cartEmpty = document.getElementById("cart-empty");
const itemCount = document.getElementById("item-count");
const totalPrice = document.getElementById("total-price");


// Sebeti sehifede gosteren funksiya
function showCart() {
  const ids = getCartIds();

  // Evvelce siyahini temizleyirik
  cartList.innerHTML = "";

  // Cemi qiymet 0-dan baslayir
  let total = 0;

  // Sebetdeki her mehsul ucun sira yaradiriq
  for (let i = 0; i < ids.length; i++) {
    const product = findProduct(ids[i]);

    if (product !== null) {
      // Mehsulun qiymetini cemi qiymete elave edirik
      total = total + product.price;

      // i = sebetdeki sirasi (0, 1, 2...). Silmek ucun lazimdir.
      cartList.innerHTML = cartList.innerHTML + `
        <div class="cart-item">
          <div class="cart-item-img ${product.color}">
            <i class="fa-solid ${product.icon}"></i>
          </div>
          <div class="cart-item-info">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
          </div>
          <button class="remove-btn" onclick="removeFromCart(${i})">
            <i class="fa-solid fa-trash"></i> Remove
          </button>
        </div>
      `;
    }
  }

  // Sayi ve cemi qiymeti yaziriq
  itemCount.innerHTML = ids.length;
  totalPrice.innerHTML = "$" + total.toFixed(2);

  // Sebet bosdursa "bos" mesajini goster, doludursa siyahi ve cemi goster
  if (ids.length === 0) {
    cartEmpty.style.display = "block";
    cartSummary.style.display = "none";
  } else {
    cartEmpty.style.display = "none";
    cartSummary.style.display = "block";
  }

  // Header-deki sayi da yenilensin
  updateCartCount();
}


// Bir mehsulu sebetden silir
// index: mehsulun sebetdeki sirasi
function removeFromCart(index) {
  const ids = getCartIds();

  // splice(index, 1) = siyahidan index yerindeki 1 elementi silir
  ids.splice(index, 1);

  saveCartIds(ids);
  showCart();
}


// Butun sebeti temizleyir
function clearCart() {
  saveCartIds([]);
  showCart();
}


// Sehife acilanda sebeti gosteririk
showCart();