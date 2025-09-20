const url = "https://68cd5abcda4697a7f305a8a6.mockapi.io/maket";
const plus = document.querySelector(".plus");
const addModal = document.querySelector(".addModal");
const addForm = document.querySelector("#addForm");
const search = document.querySelector("#search");
const roditel = document.querySelector(".roditel");
const select = document.querySelector("#select");

select.onchange = async () => {
  let value = select.value;
  let fetchUrl = url;
  if (value == "true" || value == "false") {
    fetchUrl += value;
  }
  try {
    const response = await fetch(fetchUrl);
    const products = await response.json();
    showProducts(products);
  } catch (error) {
    console.error(error);
  }
};

search.oninput = async () => {
  let value = search.value.trim();
  let fetchUrl = url;
  if (value) {
    fetchUrl+=`?projectName=${value}`;
  }
  try {
    const response = await fetch(fetchUrl);
    const products = await response.json();
    showProducts(products);
  } catch (error) {
    console.error(error);
    showProducts([]);
  }
};

async function getProducts() {
  try {
    const response = await fetch(url);
    const products = await response.json();
    showProducts(products);
  } catch (error) {
    console.error(error);
  }
}

getProducts();

function showProducts(products) {
  roditel.innerHTML = "";
  products.forEach((product) => {
    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td style="font-size: 18px;">${product.id}</td>
      <td style="color: blue; font-size: 18px;">${product.projectName}</td>
      <td><img src="${product.avatar}" alt="" style="width:32px;height:32px;"></td>
      <td>${product.status ? "Active" : "Inactive"}</td>
      <td>${product.email || "N/A"}</td>
      <td>
        <button class="btnInfo" data-id="${product.id}">📝</button>
        <button class="btnDel" data-id="${product.id}">🗑️</button>
      </td>
    `;
    tr.querySelector(".btnInfo").onclick = () => openEditModal(product);
    tr.querySelector(".btnDel").onclick = () => deleteUser(product.id);
    roditel.append(tr);
  });
}

async function deleteUser(id) {
  try {
    await fetch(`${url}/${id}`, { method: "DELETE" });
    getProducts();
  } catch (error) {
    console.error(error);
  }
}

async function updateProduct(product) {
  try {
    await fetch(`${url}/${product.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });
    getProducts();
  } catch (error) {
    console.error(error);
  }
}

function openEditModal(product) {
  addForm["image"].value = product.avatar;
  addForm["name"].value = product.projectName;
  addForm["desc"].value = product.description;
  addForm["price"].value = product.price;
  addForm["id"].value = product.id;
  addForm.querySelector(".but1").textContent = "Update";
  addModal.showModal();
}

plus.onclick = () => {
  addForm.reset();
  addForm["id"].value = "";
  addForm.querySelector(".but1").textContent = "Save";
  addModal.showModal();
};

addForm.querySelector(".btnDel").onclick = () => {
  addModal.close();
  addForm.reset();
};

addForm.onsubmit = (e) => {
  e.preventDefault();
  let product = {
    projectName: addForm["name"].value,
    price: addForm["price"].value,
    description: addForm["desc"].value,
    avatar: addForm["image"].value,
    status: true,
  };
  if (addForm["id"].value) {
    product.id = addForm["id"].value;
    updateProduct(product);
  } else {
    addProduct(product);
  }
  addModal.close();
  addForm.reset();
};

async function addProduct(product) {
  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });
    getProducts();
  } catch (error) {
    console.error(error);
  }
}