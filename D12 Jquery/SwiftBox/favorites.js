// ==========================================
// SEVIMLILER SEHIFESI
// ==========================================

// Elementleri id-sine gore tapiriq
const favList = document.getElementById("fav-list");
const favEmpty = document.getElementById("fav-empty");


// Sevimli mehsullari sehifede gosterir
function showFavorites() {
  const ids = getFavIds();

  // Evvelce siyahini temizleyirik
  favList.innerHTML = "";

  // Hec ne yoxdursa "bos" mesajini goster
  if (ids.length === 0) {
    favEmpty.style.display = "block";
  } else {
    favEmpty.style.display = "none";
  }

  // Her sevimli mehsul ucun kart yaradiriq
  for (let i = 0; i < ids.length; i++) {
    const product = findProduct(ids[i]);

    if (product !== null) {
      const removeButton = `
        <button class="remove-btn full-btn" onclick="removeFavorite(${product.id})">
          <i class="fa-solid fa-trash"></i> Remove
        </button>
      `;

      favList.innerHTML = favList.innerHTML + createCardHTML(product, removeButton);
    }
  }
}


// Remove duymesine basanda mehsulu sevimlilerden cixarir
function removeFavorite(id) {
  const ids = getFavIds();
  const newIds = [];

  // Bu id-den basqa butun id-leri yeni siyahiya yigiriq
  for (let i = 0; i < ids.length; i++) {
    if (ids[i] !== id) {
      newIds.push(ids[i]);
    }
  }

  saveFavIds(newIds);
  updateFavCount();
  showFavorites();
}


// Sehife acilanda sevimlileri gosteririk
showFavorites();

// Header-deki sebet sayini da gosteririk
updateCartCount();