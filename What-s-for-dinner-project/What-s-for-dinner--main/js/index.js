const meals = [
  {
    id: 1,
    title: "Beef Kofta with Tahini Sauce",
    time: { prep: 15, cook: 20, total: 35 },
    servings: 4,
    tags: ["Middle Eastern", "Halal"],
    rating: 4.7,
    reviewsCount: 110,
    description: "Juicy grilled beef kofta served with creamy tahini sauce.",
    ingredients: [
      "Ground beef",
      "Onion",
      "Parsley",
      "Garlic",
      "Spices",
      "Tahini sauce",
    ],
    instructions: [
      "Mix beef with onion, parsley, garlic, and spices",
      "Shape mixture into kofta logs",
      "Grill until fully cooked",
      "Prepare tahini sauce",
      "Serve hot with sauce",
    ],
    nutrition: {
      calories: "560 kcal",
      protein: "34g",
      carbs: "10g",
      fat: "42g",
      fiber: "2g",
      sodium: "620mg",
    },
    chefTips: [
      "Grate the onion for juicier kofta",
      "Do not overmix the meat",
      "Let kofta rest 5 minutes before serving",
    ],
    img: "images/beef-kofta.jpg",
  },

  {
    id: 2,
    title: "Spaghetti Carbonara",
    time: { prep: 10, cook: 15, total: 25 },
    servings: 3,
    tags: ["Quick", "Italian"],
    rating: 4.7,
    reviewsCount: 128,
    description: "Classic Italian pasta with eggs, cheese, and pancetta.",
    ingredients: [
      "Spaghetti",
      "Eggs",
      "Beef pancetta (halal)",
      "Parmesan cheese",
      "Black pepper",
      "Salt",
    ],
    instructions: [
      "Boil the spaghetti in salted water",
      "Cook beef pancetta until crispy",
      "Mix eggs with grated parmesan",
      "Combine hot pasta with egg mixture",
      "Add pancetta and black pepper",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg",
    },
    chefTips: [
      "Use room temperature eggs",
      "Reserve pasta water to adjust sauce",
      "Never add cream for authenticity",
    ],
    img: "images/carbonara.jpg",
  },

  {
    id: 3,
    title: "Grilled Chicken Salad",
    time: { prep: 15, cook: 15, total: 30 },
    servings: 2,
    tags: ["Healthy", "Easy"],
    rating: 4.4,
    reviewsCount: 56,
    description: "Fresh salad topped with juicy grilled chicken.",
    ingredients: [
      "Chicken breast",
      "Lettuce",
      "Tomatoes",
      "Cucumber",
      "Olive oil",
      "Lemon juice",
    ],
    instructions: [
      "Season the chicken",
      "Grill until cooked through",
      "Chop vegetables",
      "Slice chicken",
      "Mix and serve",
    ],
    nutrition: {
      calories: "350 kcal",
      protein: "30g",
      carbs: "10g",
      fat: "20g",
      fiber: "4g",
      sodium: "450mg",
    },
    chefTips: [
      "Marinate chicken briefly",
      "Grill on medium heat",
      "Add nuts or seeds for crunch",
    ],
    img: "images/grilled-chicken-salad.jpg",
  },

  {
    id: 4,
    title: "Cheese Burger",
    time: { prep: 10, cook: 10, total: 20 },
    servings: 2,
    tags: ["American", "Fast", "Halal"],
    rating: 4.5,
    reviewsCount: 102,
    description: "Juicy beef burger topped with melted cheese.",
    ingredients: [
      "Beef patty",
      "Burger buns",
      "Cheese slices",
      "Lettuce",
      "Tomato",
      "Burger sauce",
    ],
    instructions: [
      "Grill beef patty",
      "Toast buns",
      "Melt cheese",
      "Assemble burger",
      "Serve hot",
    ],
    nutrition: {
      calories: "700 kcal",
      protein: "40g",
      carbs: "45g",
      fat: "40g",
      fiber: "3g",
      sodium: "900mg",
    },
    chefTips: [
      "Do not press the patty",
      "Toast buns with butter",
      "Let meat rest before assembling",
    ],
    img: "images/cheese-burger.jpg",
  },

  {
    id: 5,
    title: "Margherita Pizza",
    time: { prep: 30, cook: 20, total: 50 },
    servings: 4,
    tags: ["Italian", "Vegetarian"],
    rating: 4.8,
    reviewsCount: 210,
    description: "Classic pizza with tomato sauce and mozzarella.",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Mozzarella",
      "Basil",
      "Olive oil",
      "Salt",
    ],
    instructions: [
      "Prepare dough",
      "Spread sauce",
      "Add cheese",
      "Bake until golden",
      "Garnish with basil",
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "22g",
      carbs: "78g",
      fat: "24g",
      fiber: "4g",
      sodium: "720mg",
    },
    chefTips: [
      "Use fresh mozzarella",
      "Bake in a very hot oven",
      "Add basil after baking",
    ],
    img: "images/margherita-pizza.jpg",
  },

  {
    id: 6,
    title: "Chicken Shawarma",
    time: { prep: 30, cook: 25, total: 55 },
    servings: 4,
    tags: ["Middle Eastern", "Halal"],
    rating: 4.6,
    reviewsCount: 170,
    description: "Marinated chicken cooked with shawarma spices.",
    ingredients: [
      "Chicken thighs",
      "Yogurt",
      "Garlic",
      "Shawarma spices",
      "Lemon juice",
      "Salt",
    ],
    instructions: [
      "Marinate chicken",
      "Rest in fridge",
      "Cook until browned",
      "Slice thinly",
      "Serve with bread",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "32g",
      carbs: "18g",
      fat: "28g",
      fiber: "2g",
      sodium: "650mg",
    },
    chefTips: [
      "Marinate overnight",
      "Use thighs for juiciness",
      "Serve with garlic sauce",
    ],
    img: "images/chicken-shawarma.jpg",
  },

  {
    id: 7,
    title: "Beef Tacos",
    time: { prep: 10, cook: 15, total: 25 },
    servings: 3,
    tags: ["Mexican", "Fast", "Halal"],
    rating: 4.3,
    reviewsCount: 95,
    description: "Crispy tacos filled with seasoned beef.",
    ingredients: [
      "Ground beef",
      "Taco shells",
      "Onion",
      "Tomato",
      "Cheese",
      "Taco seasoning",
    ],
    instructions: [
      "Cook beef with seasoning",
      "Warm taco shells",
      "Fill shells",
      "Add toppings",
      "Serve immediately",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "26g",
      carbs: "38g",
      fat: "30g",
      fiber: "4g",
      sodium: "720mg",
    },
    chefTips: ["Warm shells first", "Add lime juice", "Serve fresh"],
    img: "images/beef-tacos.jpg",
  },

  {
    id: 8,
    title: "Butter Chicken",
    time: { prep: 25, cook: 30, total: 55 },
    servings: 4,
    tags: ["Indian", "Halal"],
    rating: 4.7,
    reviewsCount: 140,
    description: "Rich and creamy Indian chicken curry.",
    ingredients: [
      "Chicken",
      "Butter",
      "Tomato puree",
      "Cream",
      "Garlic",
      "Spices",
    ],
    instructions: [
      "Cook chicken",
      "Prepare sauce",
      "Add butter and cream",
      "Simmer gently",
      "Serve with rice",
    ],
    nutrition: {
      calories: "600 kcal",
      protein: "34g",
      carbs: "22g",
      fat: "42g",
      fiber: "3g",
      sodium: "800mg",
    },
    chefTips: [
      "Simmer slowly",
      "Balance cream with acidity",
      "Use ghee for flavor",
    ],
    img: "images/butter-chicken.jpg",
  },

  {
    id: 9,
    title: "Fried Rice",
    time: { prep: 10, cook: 10, total: 20 },
    servings: 2,
    tags: ["Asian", "Quick"],
    rating: 4.2,
    reviewsCount: 88,
    description: "Stir-fried rice with vegetables and soy sauce.",
    ingredients: [
      "Cooked rice",
      "Vegetables",
      "Soy sauce",
      "Eggs",
      "Garlic",
      "Oil",
    ],
    instructions: [
      "Heat oil",
      "Cook vegetables",
      "Add rice and soy sauce",
      "Stir in eggs",
      "Serve hot",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "14g",
      carbs: "60g",
      fat: "16g",
      fiber: "3g",
      sodium: "700mg",
    },
    chefTips: ["Use day-old rice", "Cook on high heat", "Do not overcrowd pan"],
    img: "images/fried-rice.jpg",
  },

  {
    id: 10,
    title: "Lasagna",
    time: { prep: 30, cook: 40, total: 70 },
    servings: 6,
    tags: ["Italian", "Baked", "Halal"],
    rating: 4.8,
    reviewsCount: 160,
    description: "Layered pasta with meat sauce and cheese.",
    ingredients: [
      "Lasagna sheets",
      "Ground beef",
      "Tomato sauce",
      "Mozzarella",
      "Ricotta",
      "Onion",
    ],
    instructions: [
      "Prepare meat sauce",
      "Layer pasta and sauce",
      "Add cheese",
      "Bake until bubbly",
      "Rest before serving",
    ],
    nutrition: {
      calories: "720 kcal",
      protein: "38g",
      carbs: "58g",
      fat: "42g",
      fiber: "4g",
      sodium: "850mg",
    },
    chefTips: [
      "Let rest before cutting",
      "Cover with foil first half",
      "Use béchamel for creaminess",
    ],
    img: "images/lasagna.jpg",
  },

  {
    id: 11,
    title: "Falafel Wrap",
    time: { prep: 35, cook: 20, total: 55 },
    servings: 4,
    tags: ["Vegan", "Middle Eastern"],
    rating: 4.1,
    reviewsCount: 64,
    description: "Crispy falafel wrapped in pita bread.",
    ingredients: [
      "Chickpeas",
      "Herbs",
      "Garlic",
      "Pita bread",
      "Tahini sauce",
      "Oil",
    ],
    instructions: [
      "Blend chickpeas",
      "Form balls",
      "Fry until crispy",
      "Wrap in pita",
      "Add sauce",
    ],
    nutrition: {
      calories: "430 kcal",
      protein: "14g",
      carbs: "48g",
      fat: "20g",
      fiber: "8g",
      sodium: "600mg",
    },
    chefTips: [
      "Soak chickpeas overnight",
      "Avoid canned beans",
      "Serve with pickles",
    ],
    img: "images/falafel-wrap.jpg",
  },

  {
    id: 12,
    title: "Grilled Salmon",
    time: { prep: 10, cook: 15, total: 25 },
    servings: 2,
    tags: ["Healthy", "Seafood"],
    rating: 4.6,
    reviewsCount: 77,
    description: "Perfectly grilled salmon with lemon flavor.",
    ingredients: [
      "Salmon fillet",
      "Lemon",
      "Olive oil",
      "Garlic",
      "Salt",
      "Pepper",
    ],
    instructions: [
      "Season salmon",
      "Preheat grill",
      "Grill evenly",
      "Add lemon",
      "Serve hot",
    ],
    nutrition: {
      calories: "410 kcal",
      protein: "34g",
      carbs: "2g",
      fat: "28g",
      fiber: "0g",
      sodium: "420mg",
    },
    chefTips: [
      "Do not overcook",
      "Use skin-on fillet",
      "Let rest after grilling",
    ],
    img: "images/grilled-salmon.jpg",
  },

  {
    id: 13,
    title: "Pancakes",
    time: { prep: 10, cook: 10, total: 20 },
    servings: 3,
    tags: ["Breakfast", "Sweet"],
    rating: 4.9,
    reviewsCount: 190,
    description: "Fluffy pancakes served with syrup.",
    ingredients: ["Flour", "Milk", "Eggs", "Baking powder", "Sugar", "Butter"],
    instructions: [
      "Mix dry ingredients",
      "Add wet ingredients",
      "Heat pan",
      "Cook pancakes",
      "Serve with syrup",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "12g",
      carbs: "68g",
      fat: "22g",
      fiber: "2g",
      sodium: "540mg",
    },
    chefTips: [
      "Do not overmix batter",
      "Let batter rest",
      "Flip when bubbles appear",
    ],
    img: "images/pancakes.jpg",
  },
];

let selectedindex = 0;
let selectmeal = document.querySelector(".select-indexofrecipe");
let mealimg = document.querySelector(".food-img img");
mealimg.setAttribute("class", "object-fit-cover rounded-top-5");
let rate = document.querySelector(".rate-views p");
let reviews = document.querySelector(".reviews");
let preptime = document.querySelector(".preptime p span");
let cooktime = document.querySelector(".cooktime p span");
let servings = document.querySelector(".servings p span");
let level = document.querySelector(".level");
let cat = document.querySelector(".cat");
let alerttime = document.querySelector(".alert-preparetime");
let title = document.querySelector(".food-name h3");
let desc = document.querySelector(".food-name .desc");
let ingredients = document.querySelector(".ingredients");
let chefTips = document.querySelector(".chefTips");
let nutrition = document.querySelector(".nutrition");
let instructions = document.querySelector(".instructions");
function addeleme() {
  mealimg.setAttribute("src", meals[selectedindex].img);
  rate.innerHTML = meals[selectedindex].rating;
  reviews.innerHTML = `(${meals[selectedindex].reviewsCount} reviews) `;
  preptime.innerHTML = meals[selectedindex].time.prep;
  cooktime.innerHTML = meals[selectedindex].time.cook;
  servings.innerHTML = meals[selectedindex].servings;
  level.innerHTML = meals[selectedindex].tags[0];
  cat.innerHTML = meals[selectedindex].tags[1];
  if (meals[selectedindex].time.total >= 45) {
    alerttime.classList.replace("d-none", "d-flex");
  } else {
    alerttime.classList.replace("d-flex", "d-none");
  }
  title.innerHTML = meals[selectedindex].title;
  desc.innerHTML = meals[selectedindex].description;
  ingredientsCreating();
  instructionsCreating();
  nutritionCreating();
  chefTipsCreating();
}
addeleme();
selectmeal.addEventListener("click", function () {
  selectedindex = Math.floor(Math.random() * meals.length);
  addeleme();
});
function ingredientsCreating() {
  let ingredientsCartona = "";
  for (const element of meals[selectedindex].ingredients) {
    ingredientsCartona += `                          <div class="element-1 d-flex column-gap-2">
                            <p class="rounded-circle m-0">${
                              meals[selectedindex].ingredients.indexOf(
                                element
                              ) + 1
                            }</p>
                            <span class="ingre">${element}</span>
                          </div>`;
  }
  ingredients.innerHTML = ingredientsCartona;
}
function instructionsCreating() {
  let instructionsCartona = "";
  for (const element of meals[selectedindex].instructions) {
    instructionsCartona += `                         <div class="element-2 d-flex align-items-center column-gap-2">
  <p class="rounded-4 m-0 fw-bold fs-5">
    ${meals[selectedindex].instructions.indexOf(element) + 1}
  </p>
  <span class="fs-6">${element}</span>
</div>`;
  }
  instructions.innerHTML = instructionsCartona;
}
function nutritionCreating() {
  let nutritionCartona = `                          <div class="element-3 d-flex justify-content-between align-items-center p-3 rounded-3">
                            <div class="d-flex align-items-center column-gap-2">
                              <div class="logoo logo-1"><i class="fa-solid fa-fire"></i></div>
                              <span class="m-0 small text-muted fw-medium">Calories</span>
                            </div>
                            <p class="caloreies m-0 fw-bold">${meals[selectedindex].nutrition.calories}</p>

                          </div>
                          <div class="element-3 d-flex justify-content-between align-items-center p-3 rounded-3">
                            <div class="d-flex align-items-center column-gap-2">
                              <div class="logoo logo-2"><i class="fa-solid fa-dumbbell"></i></div>
                              <span class="m-0 small text-muted fw-medium">Protein</span>
                            </div>
                            <p class="protein m-0 fw-bold">${meals[selectedindex].nutrition.protein}</p>

                          </div>
                          <div class="element-3 d-flex justify-content-between align-items-center p-3 rounded-3">
                            <div class="d-flex align-items-center column-gap-2">
                              <div class="logoo logo-3"><i class="fa-solid fa-wheat-awn"></i></div>
                              <span class="m-0 small text-muted fw-medium">Carbohydrates</span>
                            </div>
                            <p class="carbohydrates m-0 fw-bold">${meals[selectedindex].nutrition.carbs}</p>

                          </div>
                          <div class="element-3 d-flex justify-content-between align-items-center p-3 rounded-3">
                            <div class="d-flex align-items-center column-gap-2">
                              <div class="logoo logo-4"><i class="fa-solid fa-droplet"></i></div>
                              <span class="m-0 small text-muted fw-medium">Fat</span>
                            </div>
                            <p class="fat m-0 fw-bold">${meals[selectedindex].nutrition.fat}</p>

                          </div>
                          <div class="element-3 d-flex justify-content-between align-items-center p-3 rounded-3">
                            <div class="d-flex align-items-center column-gap-2">
                              <div class="logoo logo-5"><i class="fa-solid fa-seedling"></i></div>
                              <span class="m-0 small text-muted fw-medium">Fiber</span>
                            </div>
                            <p class="fiber m-0 fw-bold">${meals[selectedindex].nutrition.fiber}</p>

                          </div>
                                                    <div class="element-3 d-flex justify-content-between align-items-center p-3 rounded-3">
                            <div class="d-flex align-items-center column-gap-2">
                              <div class="logoo logo-4"><i class="fa-solid fa-cube"></i></div>
                              <span class="m-0 small text-muted fw-medium">Sodium</span>
                            </div>
                            <p class="sodium m-0 fw-bold">${meals[selectedindex].nutrition.sodium}</p>

                          </div>
`;
  nutrition.innerHTML = nutritionCartona;
}
function chefTipsCreating() {
  let chefTipsCartona = "";
  for (const element of meals[selectedindex].chefTips) {
    chefTipsCartona += `                          <div class="p-2 chef-note d-flex align-items-center rounded-2">
                            <i class="fa-solid fs-5 fa-circle-check me-3" style="color: #e17100;"></i>
                            <p class="chef-instruction small m-0">${element}</p>
                          </div>`;
  }
  chefTips.innerHTML = chefTipsCartona;
}
