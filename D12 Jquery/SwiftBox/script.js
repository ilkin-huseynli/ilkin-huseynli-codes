// ==========================================
// ANA SEHIFE: MEHSULLARI GOSTER VE AXTAR
// ==========================================

// 1. HTML-deki elementleri id-sine gore tapiriq
const grid = document.getElementById("products-grid");
const emptyMessage = document.getElementById("empty-message");
const noResults = document.getElementById("no-results");
const searchInput = document.getElementById("search-input");

// 2. Yaddasdan secilmis mehsullarin id-lerini aliriq
const selectedIds = getSelectedIds();


// 3. Mehsullari gosteren funksiya
// searchText: inputa yazilan yazi (bosdursa hamisi gorunur)
function showProducts(searchText) {

  // Evvelce hər seyi temizleyirik
  grid.innerHTML = "";
  emptyMessage.style.display = "none";
  noResults.style.display = "none";

  // Hec ne secilmeyibse "No products yet" mesajini gosterib dayanirig
  if (selectedIds.length === 0) {
    emptyMessage.style.display = "block";
    return;
  }

  // Yazini kicik herflere ceviririk ve etrafindaki bosluqlari silirik
  // Meselen: "  IPHONE " -> "iphone"
  const text = searchText.toLowerCase().trim();

  // Neçe mehsul tapildigini sayiriq
  let foundCount = 0;

  // Secilmis mehsullarin uzerinden bir-bir kecirik
  for (let i = 0; i < selectedIds.length; i++) {
    const product = findProduct(selectedIds[i]);

    if (product !== null) {

      // Mehsulun adini da kicik herflere ceviririk
      const name = product.name.toLowerCase();

      // Adin icinde axtarilan yazi varsa, karti gosteririk
      // (yazi bosdursa, includes her zaman true verir, hamisi gorunur)
      if (name.includes(text)) {

        const cartButton = `
          <button class="cart-btn" onclick="clickAddToCart(this, ${product.id})">
            <i class="fa-solid fa-cart-plus"></i> Add to cart
          </button>
        `;

        grid.innerHTML = grid.innerHTML + createCardHTML(product, cartButton);
        foundCount = foundCount + 1;
      }
    }
  }

  // Hec ne tapilmayibsa "No products found" mesajini gosteririk
  if (foundCount === 0) {
    noResults.style.display = "block";
  }
}


// 4. Inputa her herf yazilanda showProducts isleyir
searchInput.addEventListener("input", function () {
  showProducts(searchInput.value);
});


// 5. Sehife acilanda butun mehsullari gosteririk
showProducts("");

// 6. Sebet sayini gosteririk
updateCartCount();


// ==========================================
// "ADD TO CART" DUYMESI: 1 SANIYELIK "ADDED"
// ==========================================
function clickAddToCart(button, id) {

  // Daxil olmayibsa, sebete elave etmirik, giris modalini aciriq
  if (isLoggedIn() === false) {
    openAuthModal("Please sign in to add products to your cart.");
    return;
  }

  // Duyme artiq "Added" gostərirsə, ikinci defe elave olunmasin
  if (button.disabled === true) {
    return;
  }

  // Duyme artiq "Added" gostərirsə, ikinci defe elave olunmasin
  if (button.disabled === true) {
    return;
  }

  // 1. Mehsulu sebete elave edirik
  addToCart(id);

  // 2. Duymenin kohne yazisini yadda saxlayiriq
  const oldText = button.innerHTML;

  // 3. Duymeni "Added" edirik
  button.innerHTML = '<i class="fa-solid fa-check"></i> Added';
  button.classList.add("added-btn");
  button.disabled = true;

  // 4. 1 saniyeden sonra evvelki hala qaytaririq
  setTimeout(function () {
    button.innerHTML = oldText;
    button.classList.remove("added-btn");
    button.disabled = false;
  }, 1000);
}