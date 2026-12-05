// ==========================================
// 1. BUTUN MEHSULLARIN SIYAHISI
// ==========================================
// Her mehsul bir obyektdir ( { ... } ).
// id her mehsul ucun ferqli olmalidir.
// oldPrice ve badge yoxdursa null yaziriq.

const allProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    icon: "fa-headphones",
    color: "bg-blue",
    rating: 4.5,
    reviews: 128,
    price: 59.99,
    oldPrice: 74.99,
    badge: "-20%"
  },
  {
    id: 2,
    name: "Smart Watch",
    icon: "fa-clock",
    color: "bg-green",
    rating: 5,
    reviews: 342,
    price: 129.00,
    oldPrice: null,
    badge: null
  },
  {
    id: 3,
    name: "Leather Backpack",
    icon: "fa-bag-shopping",
    color: "bg-brown",
    rating: 4.5,
    reviews: 87,
    price: 84.50,
    oldPrice: null,
    badge: null
  },
  {
    id: 4,
    name: "Running Shoes",
    icon: "fa-shoe-prints",
    color: "bg-red",
    rating: 5,
    reviews: 215,
    price: 67.99,
    oldPrice: 79.99,
    badge: "-15%"
  },
  {
    id: 5,
    name: "Ceramic Coffee Mug",
    icon: "fa-mug-hot",
    color: "bg-yellow",
    rating: 5,
    reviews: 461,
    price: 14.99,
    oldPrice: null,
    badge: null
  },
  {
    id: 6,
    name: "LED Desk Lamp",
    icon: "fa-lightbulb",
    color: "bg-yellow",
    rating: 4.5,
    reviews: 96,
    price: 32.00,
    oldPrice: null,
    badge: null
  },
  {
    id: 7,
    name: "Classic Sunglasses",
    icon: "fa-glasses",
    color: "bg-blue",
    rating: 4.5,
    reviews: 54,
    price: 24.50,
    oldPrice: 35.00,
    badge: "-30%"
  },
  {
    id: 8,
    name: "Bluetooth Speaker",
    icon: "fa-volume-high",
    color: "bg-green",
    rating: 5,
    reviews: 289,
    price: 45.99,
    oldPrice: null,
    badge: null
  },
  {
    id: 9,
    name: "Scented Candle Set",
    icon: "fa-fire-flame-simple",
    color: "bg-red",
    rating: 4.5,
    reviews: 173,
    price: 19.99,
    oldPrice: null,
    badge: null
  },
  {
    id: 10,
    name: "Cotton Hoodie",
    icon: "fa-shirt",
    color: "bg-brown",
    rating: 5,
    reviews: 310,
    price: 39.00,
    oldPrice: null,
    badge: null
  }
];


// ==========================================
// 2. YADDAS (localStorage) ILE ISLEMEK
// ==========================================
// localStorage brauzerin yaddasidir.
// Sehifeni baglasaq da melumat orada qalir.
// Yalniz yazi saxlaya bildiyimiz ucun siyahini
// JSON.stringify ile yaziya cevirir, JSON.parse ile geri qaytaririq.

// Secilmis mehsullarin id-lerini oxuyur. Meselen: [1, 4, 7]
function getSelectedIds() {
  const saved = localStorage.getItem("homepageProducts");

  // Yaddasda hec ne yoxdursa, bos siyahi qaytar
  if (saved === null) {
    return [];
  }

  return JSON.parse(saved);
}

// Id siyahisini yaddasa yazir
function saveSelectedIds(ids) {
  localStorage.setItem("homepageProducts", JSON.stringify(ids));
}

// Bu id secilibse true, secilmeyibse false qaytarir
function isSelected(id) {
  const ids = getSelectedIds();

  for (let i = 0; i < ids.length; i++) {
    if (ids[i] === id) {
      return true;
    }
  }

  return false;
}


// ==========================================
// 3. KART YARADAN FUNKSIYALAR
// ==========================================

// Reytinge gore 5 ulduz yaradir
// Meselen 4.5 olsa: 4 tam ulduz + 1 yarim ulduz
function getStarsHTML(rating) {
  let stars = "";

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars = stars + '<i class="fa-solid fa-star"></i>';
    } else if (rating >= i - 0.5) {
      stars = stars + '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      stars = stars + '<i class="fa-regular fa-star"></i>';
    }
  }

  return stars;
}

// Bir mehsul ucun kartin HTML kodunu yaradir
// product: mehsul obyekti, buttonHTML: karta qoyulacaq duyme
function createCardHTML(product, buttonHTML) {

  // Endirim yazisi (yalniz badge varsa)
  let badgeHTML = "";
  if (product.badge !== null) {
    badgeHTML = `<span class="badge">${product.badge}</span>`;
  }

  // Kohne qiymet (yalniz oldPrice varsa)
  let oldPriceHTML = "";
  if (product.oldPrice !== null) {
    oldPriceHTML = `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>`;
  }

  // Urek duymesi: sevimlidirse dolu ve qirmizi, deyilse bos
  let heartClass = "heart-btn";
  let heartIcon = "fa-regular fa-heart";

  if (isFavorite(product.id)) {
    heartClass = "heart-btn active";
    heartIcon = "fa-solid fa-heart";
  }

  const heartHTML = `
    <button class="${heartClass}" onclick="toggleFavorite(this, ${product.id})">
      <i class="${heartIcon}"></i>
    </button>
  `;

  // Butun kart bir blokda
  return `
    <div class="product">
      <div class="product-img ${product.color}">
        ${badgeHTML}
        ${heartHTML}
        <i class="fa-solid ${product.icon}"></i>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="stars">
          ${getStarsHTML(product.rating)}
          <span>(${product.reviews})</span>
        </div>
        <div class="price-row">
          <span class="price">$${product.price.toFixed(2)}</span>
          ${oldPriceHTML}
        </div>
        ${buttonHTML}
      </div>
    </div>
  `;
}

// ==========================================
// 4. SEBET FUNKSIYALARI
// ==========================================
// Sebet de yaddasda saxlanir, amma ayri acar adi ile: "cartProducts"
// Ana sehifedeki secilmis mehsullar ile qarismasin deye.

// Sebetdeki mehsullarin id-lerini oxuyur. Meselen: [2, 2, 5]
// (2 nomreli mehsul iki defe elave olunub)
function getCartIds() {
  const saved = localStorage.getItem("cartProducts");

  if (saved === null) {
    return [];
  }

  return JSON.parse(saved);
}

// Sebet siyahisini yaddasa yazir
function saveCartIds(ids) {
  localStorage.setItem("cartProducts", JSON.stringify(ids));
}

// Id-ye gore mehsulu tapir. Tapmasa null qaytarir.
function findProduct(id) {
  for (let i = 0; i < allProducts.length; i++) {
    if (allProducts[i].id === id) {
      return allProducts[i];
    }
  }

  return null;
}

// Mehsulu sebete elave edir
function addToCart(id) {
  const ids = getCartIds();
  ids.push(id);
  saveCartIds(ids);

  // Header-deki sayi yenileyirik
  updateCartCount();
}

// Header-deki sebet ikonunun yaninda mehsul sayini gosterir
function updateCartCount() {
  const countElement = document.getElementById("cart-count");

  // Bu sehifede sayici yoxdursa, hec ne etme
  if (countElement === null) {
    return;
  }

  const ids = getCartIds();
  countElement.innerHTML = ids.length;

  // Sebet bosdursa sayi gizlet, doludursa goster
  if (ids.length === 0) {
    countElement.style.display = "none";
  } else {
    countElement.style.display = "flex";
  }
}

// ==========================================
// 5. MEHSULLARI REDAKTE ETMEK (ad ve qiymet)
// ==========================================
// Deyisdirilmis ad ve qiymetler yaddasda "productEdits" adi ile saxlanir.
// Meselen: { "2": { name: "Super Watch", price: 99 } }
// Sehife acilanda bu deyisiklikler allProducts-un uzerine yazilir,
// ona gore ana sehifede, sebetde ve her yerde yeni ad/qiymet gorunur.

// Saxlanmis deyisikliklari oxuyur
function getEdits() {
  const saved = localStorage.getItem("productEdits");

  if (saved === null) {
    return {};
  }

  return JSON.parse(saved);
}

// Deyisiklikleri yaddasa yazir
function saveEdits(edits) {
  localStorage.setItem("productEdits", JSON.stringify(edits));
}

// Saxlanmis deyisiklikleri mehsullarin uzerine tetbiq edir
function applyEdits() {
  const edits = getEdits();

  for (let i = 0; i < allProducts.length; i++) {
    const product = allProducts[i];
    const edit = edits[product.id];

    // Bu mehsul ucun deyisiklik varsa, ad ve qiymeti deyisirik
    if (edit !== undefined) {
      product.name = edit.name;
      product.price = edit.price;
    }
  }
}

// Sehife acilanda deyisiklikleri bir defe tetbiq edirik
applyEdits();

// ==========================================
// 6. SEVIMLILER (FAVORITES)
// ==========================================
// Sevimli mehsullarin id-leri yaddasda "favoriteProducts" adi ile saxlanir.

// Sevimli mehsullarin id-lerini oxuyur. Meselen: [2, 5]
function getFavIds() {
  const saved = localStorage.getItem("favoriteProducts");

  if (saved === null) {
    return [];
  }

  return JSON.parse(saved);
}

// Sevimli siyahisini yaddasa yazir
function saveFavIds(ids) {
  localStorage.setItem("favoriteProducts", JSON.stringify(ids));
}

// Bu mehsul sevimlidirse true, deyilse false qaytarir
function isFavorite(id) {
  const ids = getFavIds();

  for (let i = 0; i < ids.length; i++) {
    if (ids[i] === id) {
      return true;
    }
  }

  return false;
}

// Urek duymesine basanda isleyir
// button: basilan duyme, id: mehsulun nomresi
function toggleFavorite(button, id) {

  const ids = getFavIds();

  if (isFavorite(id)) {
    // SEVIMLIDIRSE: siyahidan cixaririq
    const newIds = [];

    for (let i = 0; i < ids.length; i++) {
      if (ids[i] !== id) {
        newIds.push(ids[i]);
      }
    }

    saveFavIds(newIds);

    // Urek bosalir
    button.classList.remove("active");
    button.innerHTML = '<i class="fa-regular fa-heart"></i>';

  } else {
    // SEVIMLI DEYILSE: siyahiya elave edirik
    ids.push(id);
    saveFavIds(ids);

    // Urek dolur ve qirmizi olur
    button.classList.add("active");
    button.innerHTML = '<i class="fa-solid fa-heart"></i>';
  }

  // Header-deki sayi yenileyirik
  updateFavCount();

  // Sevimliler sehifesindeyikse, siyahini da yenileyirik
  if (document.getElementById("fav-list") !== null) {
    showFavorites();
  }
}

// Header-deki urek ikonunun ustunde sevimli sayini gosterir
function updateFavCount() {
  const countElement = document.getElementById("fav-count");

  // Bu sehifede sayici yoxdursa, hec ne etme
  if (countElement === null) {
    return;
  }

  const ids = getFavIds();
  countElement.innerHTML = ids.length;

  // Sevimli yoxdursa sayi gizlet, varsa goster
  if (ids.length === 0) {
    countElement.style.display = "none";
  } else {
    countElement.style.display = "flex";
  }
}

// Sehife acilanda sayi bir defe gosteririk
updateFavCount();