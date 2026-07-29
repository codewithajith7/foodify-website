let allRecipes = [];
let recipeConatinerE1 = document.getElementById("recipeContainer");

// ====================
// Get All Recipes
// ====================

async function getAllRecipes() {

    try {

        let res = await fetch("https://dummyjson.com/recipes");

        let data = await res.json();

        allRecipes = data.recipes;

        displayAllRecipes(allRecipes);

    }

    catch(err){

        console.log("Something went wrong",err);

    }

}

getAllRecipes();

// ====================
// Search Recipe
// ====================

async function searchItem(){

    let userValue=document.getElementById("userValue").value.trim();

    if(userValue===""){

        displayAllRecipes(allRecipes);

        return;

    }

    try{

        let res=await fetch(`https://dummyjson.com/recipes/search?q=${userValue}`);

        let data=await res.json();

        displayAllRecipes(data.recipes);

    }

    catch(err){

        console.log(err);

    }

}

// Enter Key Search

document.getElementById("userValue").addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        searchItem();

    }

});

// ====================
// Filter By Meal
// ====================

async function filterByMeal(){

    let meal=document.getElementById("userMeal").value;

    if(meal===""){

        displayAllRecipes(allRecipes);

        return;

    }

    try{

        let res=await fetch(`https://dummyjson.com/recipes/meal-type/${meal}`);

        let data=await res.json();

        displayAllRecipes(data.recipes);

    }

    catch(err){

        console.log(err);

    }

}

// ====================
// Filter By Cuisine
// ====================

function filterByCusine(){

    let cuisine=document.getElementById("userCusine").value;

    if(cuisine===""){

        displayAllRecipes(allRecipes);

        return;

    }

    let filtered=allRecipes.filter(recipe=>{

        return recipe.cuisine.toLowerCase()===cuisine.toLowerCase();

    });

    displayAllRecipes(filtered);

}
// ==============================
// Display All Recipes
// ==============================

function displayAllRecipes(recipes){

    recipeConatinerE1.innerHTML = "";

    if(recipes.length === 0){

        recipeConatinerE1.innerHTML = `
            <h2 style="text-align:center;">
                No Recipes Found
            </h2>
        `;

        return;

    }

    recipes.forEach(item => {

        recipeConatinerE1.innerHTML += `

        <div class="recipe-card">

            <img
                src="${item.image}"
                class="recipe-img"
                alt="${item.name}"
            >

            <h2>${item.name}</h2>

            <p><strong>Cuisine :</strong> ${item.cuisine}</p>

            <p><strong>Meal :</strong> ${item.mealType.join(", ")}</p>

            <p><strong>Rating :</strong> ⭐ ${item.rating}</p>

            <p><strong>Difficulty :</strong> ${item.difficulty}</p>

            <button onclick="getSingleRecipe(${item.id})">
                See More Details
            </button>

        </div>

        `;

    });

}
// ==============================
// Get Single Recipe
// ==============================

async function getSingleRecipe(id){

    try{

        let res = await fetch(`https://dummyjson.com/recipes/${id}`);

        let data = await res.json();

        displaySingleRecipe(data);

    }

    catch(err){

        console.log("Something went wrong",err);

    }

}



// ==============================
// Display Single Recipe
// ==============================

function displaySingleRecipe(item){

    recipeConatinerE1.innerHTML = `

    <div class="recipe-card">

        <img
            src="${item.image}"
            class="recipe-img"
            alt="${item.name}"
        >

        <h2>${item.name}</h2>

        <p><strong>Cuisine :</strong> ${item.cuisine}</p>

        <p><strong>Meal :</strong> ${item.mealType.join(", ")}</p>

        <p><strong>Rating :</strong> ⭐ ${item.rating}</p>

        <p><strong>Difficulty :</strong> ${item.difficulty}</p>

        <p><strong>Preparation Time :</strong> ${item.prepTimeMinutes} mins</p>

        <p><strong>Cooking Time :</strong> ${item.cookTimeMinutes} mins</p>

        <p><strong>Calories :</strong> ${item.caloriesPerServing}</p>

        <p><strong>Servings :</strong> ${item.servings}</p>

        <h3>Ingredients</h3>

        <ul>

            ${item.ingredients.map(ingredient => `
                <li>${ingredient}</li>
            `).join("")}

        </ul>

        <h3>Instructions</h3>

        <ol>

            ${item.instructions.map(step => `
                <li>${step}</li>
            `).join("")}

        </ol>

        <button onclick="getAllRecipes()">

            ⬅ Back To Recipes

        </button>

    </div>

    `;

}