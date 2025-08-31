// Sample recipes data
const sampleRecipes = [
    {
        id: 1,
        name: "Masala Dosa",
        category: "south-indian",
        description: "A crispy, savory crepe made from fermented rice and lentil batter, served with potato filling and coconut chutney.",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
        ingredients: [
            "2 cups rice",
            "1 cup urad dal",
            "1/2 cup poha",
            "Potatoes for filling",
            "Onions, ginger, green chilies",
            "Mustard seeds, curry leaves",
            "Salt to taste"
        ],
        instructions: [
            "Soak rice and urad dal separately for 6-8 hours",
            "Grind them to a smooth batter",
            "Add salt and let it ferment overnight",
            "Prepare potato filling with onions and spices",
            "Spread batter on hot tawa in circular motion",
            "Add filling and fold the dosa",
            "Serve hot with chutney and sambar"
        ],
        cookingTime: 30
    },
    {
        id: 2,
        name: "Gulab Jamun",
        category: "desserts",
        description: "Soft, spongy milk-solid balls soaked in rose-flavored sugar syrup, a classic Indian dessert.",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
        ingredients: [
            "1 cup khoya (milk solids)",
            "1/4 cup all-purpose flour",
            "1/4 tsp baking soda",
            "2 cups sugar",
            "2 cups water",
            "Cardamom powder",
            "Rose water",
            "Ghee for frying"
        ],
        instructions: [
            "Mix khoya, flour, and baking soda to form a dough",
            "Shape into small balls",
            "Prepare sugar syrup with cardamom and rose water",
            "Heat ghee and fry the balls until golden brown",
            "Soak the fried balls in warm sugar syrup",
            "Let them rest for 2-3 hours",
            "Serve warm or at room temperature"
        ],
        cookingTime: 45
    },
    {
        id: 3,
        name: "Mango Lassi",
        category: "beverages",
        description: "A refreshing yogurt-based drink made with ripe mangoes, perfect for hot summer days.",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop",
        ingredients: [
            "2 ripe mangoes",
            "1 cup yogurt",
            "1/2 cup milk",
            "2 tbsp sugar",
            "1/4 tsp cardamom powder",
            "Ice cubes",
            "Saffron strands (optional)"
        ],
        instructions: [
            "Peel and chop the mangoes",
            "Blend mangoes with yogurt and milk",
            "Add sugar and cardamom powder",
            "Blend until smooth and creamy",
            "Add ice cubes and blend again",
            "Garnish with saffron strands",
            "Serve chilled immediately"
        ],
        cookingTime: 10
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeDarkMode();
    initializeRecipes();
    initializeSearch();
    initializeCategoryFilter();
    initializeFavorites();
    initializeContactForm();
    initializeRecipeForm();
    initializeRecipeDetail();
});

// Dark Mode Functionality
function initializeDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

// Recipe Management
function initializeRecipes() {
    const recipesGrid = document.getElementById('recipesGrid');
    if (recipesGrid) {
        displayRecipes(getAllRecipes());
    }
}

function getAllRecipes() {
    const userRecipes = JSON.parse(localStorage.getItem('userRecipes') || '[]');
    return [...sampleRecipes, ...userRecipes];
}

function displayRecipes(recipes) {
    const recipesGrid = document.getElementById('recipesGrid');
    if (!recipesGrid) return;
    
    recipesGrid.innerHTML = '';
    
    recipes.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipesGrid.appendChild(recipeCard);
    });
}

function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const isFavorite = favorites.some(fav => fav.id === recipe.id);
    
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">
        <div class="recipe-content">
            <h3>${recipe.name}</h3>
            <p>${recipe.description}</p>
            <div class="recipe-meta">
                <span class="cooking-time">${recipe.cookingTime} mins</span>
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${recipe.id})">
                    ${isFavorite ? '❤️' : '🤍'}
                </button>
            </div>
            <a href="recipe.html?id=${recipe.id}" class="view-recipe-btn">View Recipe</a>
        </div>
    `;
    
    return card;
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const recipes = getAllRecipes();
            const filteredRecipes = recipes.filter(recipe => 
                recipe.name.toLowerCase().includes(query) ||
                recipe.description.toLowerCase().includes(query)
            );
            displayRecipes(filteredRecipes);
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
            }
        });
    }
}

// Category Filter
function initializeCategoryFilter() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            const recipes = getAllRecipes();
            const filteredRecipes = recipes.filter(recipe => recipe.category === category);
            displayRecipes(filteredRecipes);
        });
    });
}

// Favorites Functionality
function initializeFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    const noFavorites = document.getElementById('noFavorites');
    
    if (favoritesGrid) {
        displayFavorites();
    }
}

function displayFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    const noFavorites = document.getElementById('noFavorites');
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (favorites.length === 0) {
        favoritesGrid.style.display = 'none';
        noFavorites.style.display = 'block';
    } else {
        favoritesGrid.style.display = 'grid';
        noFavorites.style.display = 'none';
        
        favoritesGrid.innerHTML = '';
        favorites.forEach(recipe => {
            const favoriteCard = createFavoriteCard(recipe);
            favoritesGrid.appendChild(favoriteCard);
        });
    }
}

function createFavoriteCard(recipe) {
    const card = document.createElement('div');
    card.className = 'favorite-card';
    
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">
        <div class="favorite-content">
            <h3>${recipe.name}</h3>
            <button class="remove-btn" onclick="removeFromFavorites(${recipe.id})">❌ Remove</button>
        </div>
    `;
    
    return card;
}

function toggleFavorite(recipeId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const allRecipes = getAllRecipes();
    const recipe = allRecipes.find(r => r.id === recipeId);
    
    if (!recipe) return;
    
    const existingIndex = favorites.findIndex(fav => fav.id === recipeId);
    
    if (existingIndex > -1) {
        favorites.splice(existingIndex, 1);
    } else {
        favorites.push(recipe);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Update UI
    const recipesGrid = document.getElementById('recipesGrid');
    if (recipesGrid) {
        displayRecipes(getAllRecipes());
    }
    
    const favoritesGrid = document.getElementById('favoritesGrid');
    if (favoritesGrid) {
        displayFavorites();
    }
}

function removeFromFavorites(recipeId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const updatedFavorites = favorites.filter(fav => fav.id !== recipeId);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    displayFavorites();
}

// Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                alert('Thank you for your feedback!');
                contactForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
}

// Recipe Submission Form
function initializeRecipeForm() {
    const recipeForm = document.getElementById('recipeForm');
    
    if (recipeForm) {
        recipeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(recipeForm);
            const recipe = {
                id: Date.now(), // Simple ID generation
                name: formData.get('recipeName'),
                category: formData.get('category'),
                description: formData.get('description'),
                image: formData.get('imageUrl') || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
                ingredients: formData.get('ingredients').split('\n').filter(item => item.trim()),
                instructions: formData.get('instructions').split('\n').filter(step => step.trim()),
                cookingTime: parseInt(formData.get('cookingTime'))
            };
            
            // Save to localStorage
            const userRecipes = JSON.parse(localStorage.getItem('userRecipes') || '[]');
            userRecipes.push(recipe);
            localStorage.setItem('userRecipes', JSON.stringify(userRecipes));
            
            alert('Your recipe has been added!');
            recipeForm.reset();
        });
    }
}

// Recipe Detail Page
function initializeRecipeDetail() {
    const recipeContent = document.getElementById('recipeContent');
    
    if (recipeContent) {
        const urlParams = new URLSearchParams(window.location.search);
        const recipeId = parseInt(urlParams.get('id'));
        
        if (recipeId) {
            const allRecipes = getAllRecipes();
            const recipe = allRecipes.find(r => r.id === recipeId);
            
            if (recipe) {
                displayRecipeDetail(recipe);
            } else {
                recipeContent.innerHTML = '<h2>Recipe not found</h2>';
            }
        } else {
            recipeContent.innerHTML = '<h2>No recipe selected</h2>';
        }
    }
}

function displayRecipeDetail(recipe) {
    const recipeContent = document.getElementById('recipeContent');
    
    recipeContent.innerHTML = `
        <div class="recipe-header">
            <h1>${recipe.name}</h1>
            <img src="${recipe.image}" alt="${recipe.name}">
        </div>
        <div class="recipe-info">
            <div class="ingredients">
                <h3>Ingredients</h3>
                <ul>
                    ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                </ul>
            </div>
            <div class="instructions">
                <h3>Cooking Instructions</h3>
                <ol>
                    ${recipe.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                </ol>
            </div>
        </div>
        <div class="recipe-meta">
            <p><strong>Cooking Time:</strong> ${recipe.cookingTime} minutes</p>
            <p><strong>Category:</strong> ${recipe.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
        </div>
    `;
}

// Utility Functions
function getRecipeById(id) {
    const allRecipes = getAllRecipes();
    return allRecipes.find(recipe => recipe.id === id);
}

// Global functions for HTML onclick handlers
window.toggleFavorite = toggleFavorite;
window.removeFromFavorites = removeFromFavorites;
