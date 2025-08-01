function submitRecipe() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const fullRecipe = document.getElementById("fullRecipe").value;
  const date = new Date().toLocaleDateString();

  if (title && description && fullRecipe) {
    const recipe = { title, description, full: fullRecipe, date };
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    recipes.unshift(recipe);
    localStorage.setItem("recipes", JSON.stringify(recipes));
    window.location.href = "index.html";
  } else {
    alert("Please fill in all fields.");
  }
}
