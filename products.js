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
        <div class="product-image-wrap">
          <img src="${product.image}" alt="${product.brand} ${product.name}" class="product-image" loading="lazy">
        </div>
        <div class="product-info">
          <p class="product-brand">${product.brand}</p>
          <h3>${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <p class="product-price">${Number(product.price) > 0 ? Number(product.price).toLocaleString("fr-FR") + " DA" : "Prix sur demande"}</p>
          <button class="product-order" type="button" onclick="orderProduct(${JSON.stringify(product.name)})">Commander</button>
        </div>
      </article>
    `).join("");
  })
  .catch(error => console.error("Products loading error:", error));

function orderProduct(name) {
  const message = `Bonjour, je souhaite commander : ${name}`;
  // Remplace le numéro ci-dessous par ton numéro WhatsApp au format international, sans + ni espaces.
  const whatsappNumber = "";
  if (!whatsappNumber) {
    alert(message + "\nAjoute ton numéro WhatsApp dans products.js pour activer la commande directe.");
    return;
  }
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
}
