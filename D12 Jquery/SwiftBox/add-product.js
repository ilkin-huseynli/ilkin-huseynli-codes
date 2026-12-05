// ==========================================
// ADD PRODUCT SEHIFESI
// ==========================================

// Mehsullarin gosterileceyi yeri tapiriq
const catalog = document.getElementById("catalog");


// Butun mehsullari sehifede gosteren funksiya
function showProducts() {

  // Evvelce sehifeni temizleyirik ki, kartlar tekrarlanmasin
  catalog.innerHTML = "";

  // Butun mehsullarin uzerinden bir-bir kecirik
  for (let i = 0; i < allProducts.length; i++) {
    const product = allProducts[i];
    let buttonHTML = "";

    // Mehsul artiq secilibse yasil "Added" duymesi,
    // secilmeyibse adi "Add to homepage" duymesi qoyuruq.
    // onclick="toggleProduct(3)" demekdir: duymeye basanda
    // toggleProduct funksiyasi 3 ededi ile isleyecek.
    if (isSelected(product.id)) {
      buttonHTML = '<button class="cart-btn added-btn" onclick="toggleProduct(' + product.id + ')">';
      buttonHTML = buttonHTML + '<i class="fa-solid fa-check"></i> Added';
      buttonHTML = buttonHTML + '</button>';
    } else {
      buttonHTML = '<button class="cart-btn" onclick="toggleProduct(' + product.id + ')">';
      buttonHTML = buttonHTML + '<i class="fa-solid fa-plus"></i> Add to homepage';
      buttonHTML = buttonHTML + '</button>';
    }

    // Karti yaradib sehifeye elave edirik
    catalog.innerHTML = catalog.innerHTML + createCardHTML(product, buttonHTML);
  }
}


// Duymeye basanda isleyen funksiya
// Mehsul secilibse siyahidan cixarir, secilmeyibse elave edir
function toggleProduct(id) {

  // Hazirki secilmis id-leri aliriq
  const ids = getSelectedIds();

  if (isSelected(id)) {
    // SECILIBSE: bu id-ni cixarib yeni siyahi duzeldirik
    const newIds = [];

    for (let i = 0; i < ids.length; i++) {
      if (ids[i] !== id) {
        newIds.push(ids[i]);
      }
    }

    saveSelectedIds(newIds);

  } else {
    // SECILMEYIBSE: id-ni siyahiya elave edirik
    ids.push(id);
    saveSelectedIds(ids);
  }

  // Duymelerin gorunusu yenilensin deye mehsullari yeniden cekirik
  showProducts();
}


// Yalniz admin gire biler. Deyilse ana sehifeye gonderilir.
if (requireAdmin()) {
  showProducts();
}