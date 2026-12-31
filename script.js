
// Recipe Data

const recipes = [

    {
        id: 1,
        name: "Chicken Biryani",
        category: "Non-Veg",
        meal: "Lunch",
        time: "45 mins",
        difficulty: "Medium",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500",
        ingredients: ["Rice", "Chicken", "Onion", "Spices", "Curd"],
        instructions: "Cook rice and chicken with spices. Combine them and cook until ready."
    },

    {
        id: 2,
        name: "Pizza",
        category: "Fast Food",
        meal: "Dinner",
        time: "30 mins",
        difficulty: "Easy",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
        ingredients: ["Pizza Base", "Cheese", "Tomato", "Capsicum"],
        instructions: "Add sauce and toppings to the pizza base. Bake until the cheese melts."
    },

    {
        id: 3,
        name: "Pasta",
        category: "Veg",
        meal: "Lunch",
        time: "25 mins",
        difficulty: "Easy",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
        ingredients: ["Pasta", "Tomato Sauce", "Cheese", "Vegetables"],
        instructions: "Boil pasta. Add sauce, vegetables and cheese. Mix well."
    },

    {
        id: 4,
        name: "Burger",
        category: "Fast Food",
        meal: "Dinner",
        time: "20 mins",
        difficulty: "Easy",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
        ingredients: ["Burger Bun", "Patty", "Lettuce", "Tomato", "Cheese"],
        instructions: "Place the patty and vegetables between burger buns."
    },

    {
        id: 5,
        name: "Veg Fried Rice",
        category: "Veg",
        meal: "Lunch",
        time: "20 mins",
        difficulty: "Easy",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500",
        ingredients: ["Rice", "Carrot", "Beans", "Onion", "Soy Sauce"],
        instructions: "Cook rice and mix with vegetables and soy sauce."
    },

    {
        id: 6,
        name: "Pancakes",
        category: "Dessert",
        meal: "Breakfast",
        time: "25 mins",
        difficulty: "Easy",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500",
        ingredients: ["Flour", "Milk", "Egg", "Sugar", "Butter"],
        instructions: "Mix ingredients and cook on a pan until golden."
    },

    {
        id: 7,
        name: "French Fries",
        category: "Fast Food",
        meal: "Dinner",
        time: "20 mins",
        difficulty: "Easy",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
        ingredients: ["Potatoes", "Salt", "Oil"],
        instructions: "Cut potatoes into strips and cook until crispy."
    },

    {
        id: 8,
        name: "Chocolate Cake",
        category: "Dessert",
        meal: "Dessert",
        time: "50 mins",
        difficulty: "Medium",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
        ingredients: ["Flour", "Cocoa Powder", "Sugar", "Milk", "Butter"],
        instructions: "Mix ingredients and bake until fully cooked."
    },

    {
        id: 9,
        name: "Fresh Salad",
        category: "Veg",
        meal: "Lunch",
        time: "10 mins",
        difficulty: "Easy",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
        ingredients: ["Lettuce", "Tomato", "Cucumber", "Carrot"],
        instructions: "Chop all vegetables and mix together."
    },

    {
        id: 10,
        name: "Sandwich",
        category: "Fast Food",
        meal: "Breakfast",
        time: "15 mins",
        difficulty: "Easy",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500",
        ingredients: ["Bread", "Tomato", "Onion", "Cheese"],
        instructions: "Add vegetables and cheese between bread slices."
    },
    {
    id: 11,
    name: "Dosa",
    category: "Veg",
    meal: "Breakfast",
    time: "20 mins",
    difficulty: "Easy",
    rating: 4.8,
    image: "PASTE_DOSA_IMAGE_URL_HERE",
    ingredients: ["Rice", "Urad Dal", "Salt", "Oil"],
    instructions: "Prepare dosa batter and cook on a pan until golden."
},

];


// Favorites and Current Recipes

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let currentRecipes = recipes;

const container = document.getElementById("recipeContainer");


// Display Recipes

function displayRecipes(data, emptyMessage = "No recipes found!") {

    currentRecipes = data;

    container.innerHTML = "";

    document.getElementById("recipeDetails").style.display = "none";

    if (data.length === 0) {
        container.innerHTML = `<h3>${emptyMessage}</h3>`;
        return;
    }

    data.forEach(recipe => {

        const card = document.createElement("div");
        card.className = "recipe-card";

        const img = document.createElement("img");
        img.src = recipe.image;
        img.alt = recipe.name;

        const heading = document.createElement("h3");
        heading.textContent = recipe.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + recipe.category;

        const meal = document.createElement("p");
        meal.textContent = "🍽️ Meal: " + recipe.meal;

        const cookingTime = document.createElement("p");
        cookingTime.textContent = "⏱️ " + recipe.time;

        const difficulty = document.createElement("p");
        difficulty.textContent = "⭐ Difficulty: " + recipe.difficulty;

        const rating = document.createElement("p");
        rating.textContent = "🌟 Rating: " + recipe.rating + "/5";

        const viewButton = document.createElement("button");
        viewButton.textContent = "View Recipe";
        viewButton.onclick = () => viewRecipe(recipe.id);

        const favButton = document.createElement("button");
        favButton.className = "favorite-btn";

        favButton.textContent = favorites.includes(recipe.id)
            ? "❤️ Saved"
            : "🤍 Favorite";

        favButton.onclick = () => toggleFavorite(recipe.id);

        card.append(
            img,
            heading,
            category,
            meal,
            cookingTime,
            difficulty,
            rating,
            viewButton,
            favButton
        );

        container.appendChild(card);

    });

}


// Search Recipe

function searchRecipe() {

    const value = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const filtered = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(value)
    );

    document.getElementById("sectionTitle").textContent = "Search Results";

    displayRecipes(filtered);

}


// Filter by Food Category

function filterCategory() {

    const category = document.getElementById("categoryFilter").value;

    const filtered = category === "All"
        ? recipes
        : recipes.filter(recipe => recipe.category === category);

    document.getElementById("sectionTitle").textContent =
        category === "All" ? "All Recipes" : category + " Recipes";

    displayRecipes(filtered);

}


// Filter by Breakfast, Lunch and Dinner

function filterMeal(meal) {

    const filtered = recipes.filter(recipe =>
        recipe.meal === meal
    );

    document.getElementById("searchInput").value = "";

    document.getElementById("categoryFilter").value = "All";

    document.getElementById("sectionTitle").textContent =
        meal + " Recipes";

    displayRecipes(filtered);

}


// View Recipe Details

function viewRecipe(id) {

    const recipe = recipes.find(item => item.id === id);

    const details = document.getElementById("recipeDetails");

    details.innerHTML = `

        <h2>${recipe.name}</h2>

        <img src="${recipe.image}" alt="${recipe.name}">

        <p>🍽️ Meal: ${recipe.meal}</p>

        <p>⏱️ Cooking Time: ${recipe.time}</p>

        <p>⭐ Difficulty: ${recipe.difficulty}</p>

        <p>🌟 Rating: ${recipe.rating}/5</p>

        <h3>Ingredients</h3>

        <ul>
            ${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}
        </ul>

        <h3>Cooking Instructions</h3>

        <p>${recipe.instructions}</p>

        <button onclick="closeDetails()">Close</button>

    `;

    details.style.display = "block";

    details.scrollIntoView({ behavior: "smooth" });

}


// Close Recipe Details

function closeDetails() {

    document.getElementById("recipeDetails").style.display = "none";

}


// Add or Remove Favorites

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    displayRecipes(currentRecipes);

}


// Show Favorite Recipes

function showFavorites() {

    const saved = recipes.filter(recipe =>
        favorites.includes(recipe.id)
    );

    document.getElementById("sectionTitle").textContent = "My Favorites ❤️";

    displayRecipes(saved, "No favorite recipes yet! Click Favorite on a recipe to save it.");

}


// Show All Recipes

function showAllRecipes() {

    document.getElementById("searchInput").value = "";

    document.getElementById("categoryFilter").value = "All";

    document.getElementById("sectionTitle").textContent = "Popular Recipes";

    displayRecipes(recipes);

}


// Random Recipe

function randomRecipe() {

    const randomIndex = Math.floor(Math.random() * recipes.length);

    const selectedRecipe = recipes[randomIndex];

    document.getElementById("sectionTitle").textContent = "Random Recipe 🎲";

    displayRecipes([selectedRecipe]);

}


// Dark Mode

function toggleTheme() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    const button = document.getElementById("themeBtn");

    button.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

}


// Load Saved Theme

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    document.getElementById("themeBtn").textContent = "☀️ Light Mode";

}


// Display Recipes When Website Opens

displayRecipes(recipes);
