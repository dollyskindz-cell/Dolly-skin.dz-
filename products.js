fetch("products.json")
  .then(response => {
    if (!response.ok) throw new Error("Could not load products.json");
    return response.json();
  })
  .then(products => {
    const container = document.getElementById("products-grid");
    if (!container) return;
    container.innerHTML = products.map(product => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" class="product-image"
             loading="lazy" onerror="this.onerror=null;this.src='images/placeholder.png'">
        <div class="product-info">
          <p class="product-brand">${product.brand}</p>
          <h3>${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <p class="product-price">${Number(product.price) === 0 ? "السعر عند الطلب" : product.price + " DA"}</p>
          <button class="product-order" type="button" onclick="orderProduct(${JSON.stringify(product.name)})">اطلب الآن</button>
        </div>
      </article>
    `).join("");
  })
  .catch(error => console.error("Products loading error:", error));

function orderProduct(name) {
  alert("المنتج المختار: " + name);
}
