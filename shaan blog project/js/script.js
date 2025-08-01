function displayRecipes() {
  const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
  const container = document.getElementById("recipesContainer");
  container.innerHTML = "";

  recipes.forEach((recipe, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p>📅 ${recipe.date}</p>
      <p>${recipe.description}</p>
      <button onclick="readMore(${index})">Read More</button>
      <button onclick="deleteRecipe(${index})">Delete</button>
    `;
    container.appendChild(card);
  });
}

function readMore(index) {
  const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
  localStorage.setItem("selectedRecipe", JSON.stringify(recipes[index]));
  window.location.href = "recipe.html";
}

function deleteRecipe(index) {
  const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
  recipes.splice(index, 1);
  localStorage.setItem("recipes", JSON.stringify(recipes));
  displayRecipes();
}

window.onload = displayRecipes;
