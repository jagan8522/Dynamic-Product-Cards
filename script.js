let userdata = document.getElementById("userdata");
let addedProducts = [];


function fetchalldata() {
    userdata.innerHTML = "";

    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {
            data.forEach(product => createCard(product));
            addedProducts.slice().reverse().forEach(product => createCard(product, true));
        })
        .catch(error => console.error("Error fetching data:", error));
}


function createCard(product, top = false) {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" />
        <p id="title">${product.title}</p>
        <p>${product.description}</p>
        <p id="price">$${product.price}</p>
    `;
    if (top) {
        userdata.prepend(card);
    } else {
        userdata.appendChild(card);
    }
}


function addproduct() {
    let image = document.getElementById("imageInput").value;
    let title = document.getElementById("titleInput").value;
    let description = document.getElementById("descriptionInput").value;
    let price = document.getElementById("priceInput").value;

    if (!image || !title || !description || !price) {
        alert("Please fill all fields!");
        return;
    }

    let product = { image, title, description, price, category: "custom" };

  
    addedProducts.push(product);
    createCard(product, true);

   
    document.getElementById("imageInput").value = "";
    document.getElementById("titleInput").value = "";
    document.getElementById("descriptionInput").value = "";
    document.getElementById("priceInput").value = "";

   
    fetch("https://fakestoreapi.com/products", {
        method: "POST",
        headers: { 
            "Content-Type": "application/json", 
            "Accept": "application/json" 
        },
        body: JSON.stringify(product)
    })
    .then(res => res.json())
    .then(json => console.log("API response:", json))
    .catch(err => console.error("Error sending to API:", err));
}


fetchalldata();

