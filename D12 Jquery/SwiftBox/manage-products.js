// ==========================================
// MEHSULLARI IDARE ET SEHIFESI
// ==========================================

// Elementleri id-sine gore tapiriq
const manageList = document.getElementById("manage-list");
const manageEmpty = document.getElementById("manage-empty");


// Ana sehifedeki butun mehsullari siyahi kimi gosterir
function showManage() {
  const ids = getSelectedIds();

  // Evvelce siyahini temizleyirik
  manageList.innerHTML = "";

  // Hec ne yoxdursa "bos" mesajini goster
  if (ids.length === 0) {
    manageEmpty.style.display = "block";
  } else {
    manageEmpty.style.display = "none";
  }

  // Her mehsul ucun bir sira yaradiriq
  for (let i = 0; i < ids.length; i++) {
    const product = findProduct(ids[i]);

    if (product !== null) {
      manageList.innerHTML = manageList.innerHTML + `
        <div class="cart-item manage-item">

          <div class="cart-item-img ${product.color}">
            <i class="fa-solid ${product.icon}"></i>
          </div>

          <div class="manage-fields">
            <div class="field">
              <label>Name</label>
              <input type="text" id="name-${product.id}" value="${product.name}">
            </div>
            <div class="field">
              <label>Price ($)</label>
              <input type="number" step="0.01" min="0" id="price-${product.id}" value="${product.price}">
            </div>
          </div>

          <button class="save-btn" id="save-${product.id}" onclick="saveProduct(${product.id})">
            <i class="fa-solid fa-floppy-disk"></i> Save
          </button>

          <button class="remove-btn" onclick="deleteProduct(${product.id})">
            <i class="fa-solid fa-trash"></i> Delete
          </button>

        </div>
      `;
    }
  }
}


// Save duymesine basanda: yeni ad ve qiymeti yadda saxlayir
function saveProduct(id) {
  // Inputlara yazilan deyerleri oxuyuruq
  const newName = document.getElementById("name-" + id).value.trim();
  const newPrice = Number(document.getElementById("price-" + id).value);

  // Yoxlama: ad bos olmasin, qiymet 0-dan boyuk olsun
  if (newName === "") {
    alert("Please enter a product name.");
    return;
  }

  if (newPrice <= 0) {
    alert("Please enter a price greater than 0.");
    return;
  }

  // Deyisikliyi yaddasa yaziriq
  const edits = getEdits();
  edits[id] = { name: newName, price: newPrice };
  saveEdits(edits);

  // Hazirki sehifedeki mehsulu da yenileyirik
  const product = findProduct(id);
  product.name = newName;
  product.price = newPrice;

  // Duyme 1 saniyelik "Saved" gostersin
  const button = document.getElementById("save-" + id);
  button.innerHTML = '<i class="fa-solid fa-check"></i> Saved';
  button.classList.add("added-btn");

  setTimeout(function () {
    button.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Save';
    button.classList.remove("added-btn");
  }, 1000);
}


// Delete duymesine basanda: mehsulu ana sehifeden cixarir
function deleteProduct(id) {
  const product = findProduct(id);

  // Istifadeciden tesdiq isteyirik
  const sure = confirm("Remove " + product.name + " from your homepage?");

  if (sure === false) {
    return;
  }

  // Bu id-den basqa butun id-leri yeni siyahiya yigiriq
  const ids = getSelectedIds();
  const newIds = [];

  for (let i = 0; i < ids.length; i++) {
    if (ids[i] !== id) {
      newIds.push(ids[i]);
    }
  }

  saveSelectedIds(newIds);
  showManage();
}


// Yalniz admin gire biler. Deyilse ana sehifeye gonderilir.
if (requireAdmin()) {
  showManage();
  updateCartCount();
}