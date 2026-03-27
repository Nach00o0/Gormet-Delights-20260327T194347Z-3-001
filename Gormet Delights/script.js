// Recipe Database
const recipes = {
    appetizers: [
        {id: 1, title: "Bruschetta with Tomato and Basil", description: "Fresh tomatoes and basil on crispy bread", image: "https://images.unsplash.com/photo-1506280754576-f6fa8a873550?w=500&h=300&fit=crop", prepTime: "15 mins", difficulty: "Easy", ingredients: ["6 slices baguette", "3 tomatoes, diced", "1/4 cup basil", "2 cloves garlic", "3 tbsp olive oil"], instructions: ["Toast bread", "Rub with garlic", "Mix tomatoes with basil", "Top bread", "Drizzle with oil"]},
        {id: 2, title: "Stuffed Mushrooms", description: "Mushrooms filled with herbs and cheese", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=300&fit=crop", prepTime: "25 mins", difficulty: "Medium", ingredients: ["12 mushrooms", "1/2 cup breadcrumbs", "1/4 cup parmesan", "2 cloves garlic"], instructions: ["Clean mushrooms", "Mix filling", "Stuff caps", "Bake 20 mins"]},
        {id: 3, title: "Spinach Artichoke Dip", description: "Creamy dip perfect for parties", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=300&fit=crop", prepTime: "30 mins", difficulty: "Easy", ingredients: ["1 cup spinach", "1 cup artichokes", "8 oz cream cheese"], instructions: ["Mix ingredients", "Bake until bubbly"]},
        {id: 4, title: "Bacon-Wrapped Scallops", description: "Scallops wrapped in crispy bacon", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&h=300&fit=crop", prepTime: "20 mins", difficulty: "Medium", ingredients: ["12 scallops", "6 bacon strips", "2 tbsp butter"], instructions: ["Wrap scallops", "Cook 3-4 mins per side"]},
        {id: 5, title: "Caprese Skewers", description: "Fresh mozzarella and tomatoes on skewers", image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500&h=300&fit=crop", prepTime: "10 mins", difficulty: "Easy", ingredients: ["20 cherry tomatoes", "20 mozzarella balls", "Fresh basil"], instructions: ["Thread ingredients", "Drizzle with oil"]}
    ],
    "main-courses": [
        {id: 6, title: "Grilled Salmon", description: "Salmon with lemon herb butter", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&h=300&fit=crop", prepTime: "25 mins", difficulty: "Medium", ingredients: ["4 salmon fillets", "4 tbsp butter", "Fresh herbs", "1 lemon"], instructions: ["Season salmon", "Grill 4-5 mins per side", "Top with herb butter"]},
        {id: 7, title: "Chicken Parmesan", description: "Breaded chicken with marinara and cheese", image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=500&h=300&fit=crop", prepTime: "45 mins", difficulty: "Medium", ingredients: ["4 chicken breasts", "1 cup breadcrumbs", "Marinara sauce", "Mozzarella"], instructions: ["Bread chicken", "Fry until golden", "Top with sauce and cheese"]},
        {id: 8, title: "Beef Tenderloin", description: "Tender beef with red wine reduction", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&h=300&fit=crop", prepTime: "40 mins", difficulty: "Hard", ingredients: ["4 beef steaks", "1 cup red wine", "2 shallots", "Butter"], instructions: ["Sear steaks", "Make wine reduction", "Serve with sauce"]},
        {id: 9, title: "Vegetarian Lasagna", description: "Layers of pasta, vegetables, and cheese", image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500&h=300&fit=crop", prepTime: "60 mins", difficulty: "Medium", ingredients: ["Lasagna noodles", "Ricotta", "Vegetables", "Marinara"], instructions: ["Layer ingredients", "Bake 45 minutes"]},
        {id: 10, title: "Shrimp Scampi", description: "Shrimp in garlic butter over pasta", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&h=300&fit=crop", prepTime: "20 mins", difficulty: "Easy", ingredients: ["1 lb linguine", "1.5 lbs shrimp", "6 cloves garlic", "White wine"], instructions: ["Cook pasta", "Sauté shrimp with garlic", "Toss together"]}
    ],
    desserts: [
        {id: 11, title: "Chocolate Lava Cake", description: "Warm cake with molten center", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&h=300&fit=crop", prepTime: "30 mins", difficulty: "Medium", ingredients: ["Dark chocolate", "Butter", "Eggs", "Sugar"], instructions: ["Melt chocolate", "Mix batter", "Bake 12-14 mins"]},
        {id: 12, title: "Tiramisu", description: "Italian dessert with coffee and mascarpone", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&h=300&fit=crop", prepTime: "45 mins", difficulty: "Medium", ingredients: ["Ladyfingers", "Mascarpone", "Espresso", "Cocoa"], instructions: ["Make cream mixture", "Layer with coffee-soaked cookies", "Chill 4 hours"]},
        {id: 13, title: "Crème Brûlée", description: "Vanilla custard with caramelized sugar", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&h=300&fit=crop", prepTime: "50 mins", difficulty: "Hard", ingredients: ["Heavy cream", "Vanilla", "Egg yolks", "Sugar"], instructions: ["Make custard", "Bake in water bath", "Torch sugar on top"]},
        {id: 14, title: "Berry Tart", description: "Pastry shell with cream and berries", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=300&fit=crop", prepTime: "60 mins", difficulty: "Medium", ingredients: ["Tart shell", "Pastry cream", "Mixed berries"], instructions: ["Bake shell", "Make cream", "Fill and top with berries"]},
        {id: 15, title: "Chocolate Chip Cookies", description: "Classic homemade cookies", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&h=300&fit=crop", prepTime: "25 mins", difficulty: "Easy", ingredients: ["Flour", "Butter", "Sugar", "Chocolate chips"], instructions: ["Mix dough", "Drop on baking sheet", "Bake 9-11 mins"]}
    ],
    beverages: [
        {id: 16, title: "Classic Mojito", description: "Refreshing cocktail with mint and lime", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&h=300&fit=crop", prepTime: "5 mins", difficulty: "Easy", ingredients: ["White rum", "Lime juice", "Mint", "Club soda"], instructions: ["Muddle mint", "Add rum and lime", "Top with soda"]},
        {id: 17, title: "Iced Vanilla Latte", description: "Espresso with vanilla and milk", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=300&fit=crop", prepTime: "5 mins", difficulty: "Easy", ingredients: ["Espresso", "Cold milk", "Vanilla syrup", "Ice"], instructions: ["Brew espresso", "Add to iced milk", "Stir well"]},
        {id: 18, title: "Fruit Smoothie", description: "Healthy blend of fruits and yogurt", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500&h=300&fit=crop", prepTime: "5 mins", difficulty: "Easy", ingredients: ["Mixed fruits", "Greek yogurt", "Honey", "Ice"], instructions: ["Blend all ingredients", "Serve immediately"]},
        {id: 19, title: "Hot Chocolate", description: "Rich chocolate with marshmallows", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=300&fit=crop", prepTime: "10 mins", difficulty: "Easy", ingredients: ["Milk", "Dark chocolate", "Marshmallows"], instructions: ["Heat milk", "Melt chocolate", "Top with marshmallows"]},
        {id: 20, title: "Green Tea Lemonade", description: "Refreshing tea and lemon blend", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=300&fit=crop", prepTime: "15 mins", difficulty: "Easy", ingredients: ["Green tea", "Lemon juice", "Honey"], instructions: ["Brew tea", "Add lemon and honey", "Serve chilled"]}
    ],
    salads: [
        {id: 21, title: "Caesar Salad", description: "Romaine with parmesan and croutons", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&h=300&fit=crop", prepTime: "15 mins", difficulty: "Easy", ingredients: ["Romaine lettuce", "Parmesan", "Croutons", "Caesar dressing"], instructions: ["Chop lettuce", "Make dressing", "Toss and serve"]},
        {id: 22, title: "Quinoa Salad", description: "Mediterranean quinoa with vegetables", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop", prepTime: "25 mins", difficulty: "Easy", ingredients: ["Quinoa", "Cucumber", "Tomatoes", "Feta"], instructions: ["Cook quinoa", "Chop vegetables", "Mix with dressing"]},
        {id: 23, title: "Spinach Strawberry Salad", description: "Spinach with strawberries and nuts", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&h=300&fit=crop", prepTime: "10 mins", difficulty: "Easy", ingredients: ["Spinach", "Strawberries", "Pecans", "Balsamic"], instructions: ["Wash spinach", "Slice strawberries", "Drizzle with dressing"]},
        {id: 24, title: "Asian Chicken Salad", description: "Chicken with sesame ginger dressing", image: "https://images.unsplash.com/photo-1505576391880-b3f9d713dc4f?w=500&h=300&fit=crop", prepTime: "20 mins", difficulty: "Medium", ingredients: ["Grilled chicken", "Mixed greens", "Bell pepper", "Sesame dressing"], instructions: ["Grill chicken", "Prepare vegetables", "Toss with dressing"]},
        {id: 25, title: "Caprese Salad", description: "Mozzarella, tomatoes, and basil", image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500&h=300&fit=crop", prepTime: "10 mins", difficulty: "Easy", ingredients: ["Tomatoes", "Mozzarella", "Basil", "Balsamic"], instructions: ["Slice ingredients", "Arrange on plate", "Drizzle with balsamic"]}
    ]
};

// DOM Elements and State
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const recipeGrid = document.getElementById('recipeGrid');
const modal = document.getElementById('recipeModal');
let currentFilter = 'all', currentSearchTerm = '';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayRecipes();
    setupEventListeners();
    setupNavigation();
});

// Display recipes
function displayRecipes() {
    recipeGrid.innerHTML = '';
    let recipesToShow = currentFilter === 'all' ? Object.values(recipes).flat() : recipes[currentFilter] || [];
    
    if (currentSearchTerm) {
        recipesToShow = recipesToShow.filter(recipe =>
            recipe.title.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            recipe.description.toLowerCase().includes(currentSearchTerm.toLowerCase())
        );
    }
    
    if (recipesToShow.length === 0) {
        recipeGrid.innerHTML = '<p style="text-align:center;color:#666;grid-column:1/-1;">No recipes found.</p>';
        return;
    }
    
    recipesToShow.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <div class="recipe-image">
                <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
                <div class="recipe-category">${getCategoryFromId(recipe.id).replace('-', ' ')}</div>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span><i class="fas fa-clock"></i> ${recipe.prepTime}</span>
                    <span><i class="fas fa-star"></i> ${recipe.difficulty}</span>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openRecipeModal(recipe));
        recipeGrid.appendChild(card);
    });
}

function getCategoryFromId(id) {
    if (id <= 5) return 'appetizers';
    if (id <= 10) return 'main-courses';
    if (id <= 15) return 'desserts';
    if (id <= 20) return 'beverages';
    return 'salads';
}

function openRecipeModal(recipe) {
    document.getElementById('modalImage').src = recipe.image;
    document.getElementById('modalTitle').textContent = recipe.title;
    document.getElementById('modalPrepTime').textContent = recipe.prepTime;
    document.getElementById('modalDifficulty').textContent = recipe.difficulty;
    
    const ingredientsList = document.getElementById('modalIngredients');
    ingredientsList.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');
    
    const instructionsList = document.getElementById('modalInstructions');
    instructionsList.innerHTML = recipe.instructions.map(inst => `<li>${inst}</li>`).join('');
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeRecipeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function setupEventListeners() {
    searchInput.addEventListener('input', (e) => {
        currentSearchTerm = e.target.value;
        displayRecipes();
    });
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentFilter = button.getAttribute('data-category');
            displayRecipes();
        });
    });
    
    document.querySelector('.close').addEventListener('click', closeRecipeModal);
    modal.addEventListener('click', (e) => e.target === modal && closeRecipeModal());
    document.addEventListener('keydown', (e) => e.key === 'Escape' && closeRecipeModal());
    
    document.querySelector('.contact-form form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message!');
        e.target.reset();
    });
}

function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}
