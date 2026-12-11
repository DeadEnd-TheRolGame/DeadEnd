"use strict";

const catalog = document.getElementById("catalog");
const category = document.getElementById("category");
const search = document.getElementById("search");
const count = document.getElementById("count");
const normalize = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");

catalogo.forEach(group => {
  const option = document.createElement("option");
  option.value = group.categoria;
  option.textContent = group.categoria;
  category.append(option);
});

function renderCatalog() {
  const query = normalize(search.value.trim());
  const selected = category.value;
  const fragment = document.createDocumentFragment();
  let matches = 0;
  catalogo.forEach(group => {
    if (selected !== "todos" && selected !== group.categoria) return;
    group.objetos.forEach(([name, description, price]) => {
      if (!normalize(`${name} ${description} ${group.categoria}`).includes(query)) return;
      matches += 1;
      const card = document.createElement("article");
      card.className = "object-card";
      const tag = document.createElement("span");
      tag.className = "object-category";
      tag.textContent = group.categoria;
      const heading = document.createElement("h2");
      heading.textContent = name;
      const detail = document.createElement("p");
      detail.textContent = description;
      const cost = document.createElement("span");
      cost.className = "object-price";
      cost.textContent = price === undefined ? "Sin precio indicado" : `${price} $`;
      card.append(tag, heading, detail, cost);
      fragment.append(card);
    });
  });
  catalog.replaceChildren(fragment);
  count.textContent = matches === 1 ? "1 objeto encontrado" : `${matches} objetos encontrados`;
  if (!matches) {
    const empty = document.createElement("p");
    empty.textContent = "No hay objetos que coincidan. Prueba otra búsqueda o compartimento.";
    catalog.append(empty);
  }
}

search.addEventListener("input", renderCatalog);
category.addEventListener("change", renderCatalog);
renderCatalog();
