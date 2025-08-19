let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let count = document.getElementById("count");
let total = document.getElementById("total");
let submit = document.getElementById("submit");
let category = document.getElementById("category");

let mod = "create";

let tmp;

// Get Total + sign turn the string to a number

function getTotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.backgroundColor = "#040";
  } else {
    total.innerHTML = "";
    total.style.backgroundColor = "#a00d02";
  }
}

//Create product

let dataPro;
if (localStorage.product != null) {
  dataPro = JSON.parse(localStorage.product);
} else {
  dataPro = []; // create an empty array for products
}

// save to local storage

submit.onclick = function () {
  let newPro = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase(),
  };

  if (
    title.value != "" &&
    price.value != "" &&
    category.value != "" &&
    newPro.count < 100
  ) {
    if (mod === "create") {
      if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tmp] = newPro;
      mod = "create";
      submit.innerHTML = "create";
      count.style.display = "block";
    }
    ClearData();
  }

  // SaveLocalStorage

  localStorage.setItem("product", JSON.stringify(dataPro));
  showData();
};

//Clear inputs

function ClearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}

//read

function showData() {
  getTotal();
  let table = "";

  for (let i = 0; i < dataPro.length; i++) {
    let data = dataPro[i];
    table += `
        <tr>
        <td>${i + 1}</td>
        <td>${data.title}</td>
        <td>${data.price}</td>
        <td>${data.taxes}</td>
        <td>${data.ads}</td>
        <td>${data.discount}</td>
        <td>${data.count}</td>
        <td>${data.category}</td>
        <td>${data.total}</td>
        <td><button type="button"onclick="updateData(${i})" id="update" class="btn btn-warning btn-sm">Update</button></td>
        <td><button type="button" onclick="deleteData(${i})" id="delete" class="btn btn-danger btn-sm">Delete</button></td>
    </tr>
        `;
  }
  document.getElementById("tbody").innerHTML = table;
  let btnDelete = document.getElementById("deleteAll");
  if (dataPro.length > 0) {
    btnDelete.innerHTML = `
        <button class="btn btn-danger btn-bg" onclick="deleteAll()">Delete All(${dataPro.length})</button>
        `;
  } else {
    btnDelete.innerHTML = "";
  }
}

showData();

//delete

function deleteData(i) {
  dataPro.splice(i, 1);
  localStorage.product = JSON.stringify(dataPro);
  showData();
}

function deleteAll() {
  localStorage.clear();
  dataPro.splice(0);
  showData();
}

//update

function updateData(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  getTotal();
  count.style.display = "none";
  category.value = dataPro[i].category;
  submit.innerHTML = "Update";
  mod = "update";
  tmp = i;
  scroll({
    top: 0,
    behavior: "smooth",
  });
}
//search
let searchMood = "title";

function getSearchMod(id) {
  let search = document.getElementById("search");
  if (id == "searchTitle") {
    searchMood = "title";
  } else {
    searchMood = "category";
    // search.placeholder = 'Search by Category';
  }
  search.placeholder = "Search by " + searchMood;
  search.focus();
  search.value = "";
  showData();
}

function searchData(value) {
  let table = "";
  for (let i = 0; i < dataPro.length; i++) {
    if (searchMood == "title") {
      if (dataPro[i].title.includes(value.toLowerCase())) {
        let data = dataPro[i];
        table += `
                <tr>
                <td>${i}</td>
                <td>${data.title}</td>
                <td>${data.price}</td>
                <td>${data.taxes}</td>
                <td>${data.ads}</td>
                <td>${data.discount}</td>
                <td>${data.count}</td>
                <td>${data.category}</td>
                <td>${data.total}</td>
                <td><button type="button"onclick="updateData(${i})" id="update" class="btn btn-warning btn-sm">Update</button></td>
                <td><button type="button" onclick="deleteData(${i})" id="delete" class="btn btn-danger btn-sm">Delete</button></td>
            </tr>
                `;
      }
    } else {
      if (dataPro[i].category.includes(value.toLowerCase())) {
        let data = dataPro[i];
        table += `
                <tr>
                <td>${i}</td>
                <td>${data.title}</td>
                <td>${data.price}</td>
                <td>${data.taxes}</td>
                <td>${data.ads}</td>
                <td>${data.discount}</td>
                <td>${data.count}</td>
                <td>${data.category}</td>
                <td>${data.total}</td>
                <td><button type="button"onclick="updateData(${i})" id="update" class="btn btn-warning btn-sm">Update</button></td>
                <td><button type="button" onclick="deleteData(${i})" id="delete" class="btn btn-danger btn-sm">Delete</button></td>
            </tr>
                `;
      }
    }
  }
  document.getElementById("tbody").innerHTML = table;
}

// clean data
