

var meals = [
        {
                image: "meal-1.avif",
                name: "Lasagna Bolognese",
                description: "Layered Italian pasta with rich meat sauce and béchamel",
                dificulity: "Intermediate",
                nationality: "Italian",
                rate: 4.9,
                reviews: "478 reviews",
                Servings: 4,
                CookTime: "90 min",
                PrepTime: "30 min",
                ingredients: [
                        "Lasagna sheets",
                        "Ground beef",
                        "Tomatoes",
                        "Onion",
                        "Béchamel sauce"
                ],
                instructions: [
                        "Prepare sauce",
                        "Cook pasta",
                        "Layer ingredients",
                        "Bake",
                        "Serve"
                ],

                nutrition: [{ icon: "fa-fire", name: "Calories", number: "680 kcal", }
                        , { icon: "fa-dumbbell", name: "Protein", number: "42g", },
                { icon: "fa-wheat-awn", name: "Carbohydrates", number: "58g", },
                { icon: "fa-droplet", name: "Fat", number: "28g", },
                { icon: "fa-seedling", name: "Fiber", number: "6g", },
                { icon: "fa-cube", name: "Sodium", number: "920mg", },],

                chefsTaps: [
                        "Make bolognese sauce a day ahead for better flavor",
                        "Don't skip the resting time after baking",
                        "Use fresh pasta sheets for best texture",
                        "Freeze leftovers in individual portions",],


                isExtended: true
        },

        {
                image: "meal-2.avif",
                name: "Chicken Alfredo",
                description: "Creamy pasta with grilled chicken",
                dificulity: "Easy",
                nationality: "Italian",
                rate: 4.7,
                reviews: "320 reviews",
                Servings: 4,
                CookTime: "25 min",
                PrepTime: "15 min",
                ingredients: [
                        "Fettuccine",
                        "Chicken breast",
                        "Cream",
                        "Parmesan"
                ],
                instructions: [
                        "Cook pasta",
                        "Grill chicken",
                        "Prepare sauce",
                        "Mix together"
                ],

                nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "540  kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "42g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "58g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "14g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "4g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "1240mg",
                        },],



                chefsTaps: [
                        "Use full-fat coconut cream for richest sauce",
                        "Marinate chicken overnight for deeper flavor",
                        "Adjust spice level by varying the tikka paste amount",
                        "Serve with naan bread and basmati rice",

                ],



                isExtended: false
        },

        {
                image: "meal-3.avif",
                name: "Beef Wellington",
                description: "Tender beef wrapped in puff pastry",
                dificulity: "Hard",
                nationality: "British",
                rate: 4.8,
                reviews: "290 reviews",
                Servings: 6,
                CookTime: "60 min",
                PrepTime: "40 min",
                ingredients: [
                        "Beef tenderloin",
                        "Puff pastry",
                        "Mushrooms",
                        "Egg wash"
                ],
                instructions: [
                        "Prepare beef",
                        "Wrap in pastry",
                        "Bake",
                        "Serve"
                ],

                chefsTaps: [
                        "Chill before baking.",
                        "Use full-fat coconut cream for richest sauce",
                        "Adjust spice level by varying the tikka paste amount",
                        "Serve with naan bread and basmati rice",
                ],
                nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "620   kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "48g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "52g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "2g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "3g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "1240mg",
                        },],
                chefsTaps: [

                        "Use pork shoulder for best results - it stays moist",
                        "Let pork rest before shredding for juicier meat",
                        "Make your own BBQ sauce for better flavor",
                        "Leftovers freeze well for up to 3 months",

                ],
                isExtended: true
        },

        {
                image: "meal-4.avif",
                name: "Margherita Pizza",
                description: "Classic pizza with tomato and mozzarella",
                dificulity: "Easy",
                nationality: "Italian",
                rate: 4.9,
                reviews: "510 reviews",
                Servings: 4,
                CookTime: "15 min",
                PrepTime: "20 min",
                ingredients: [
                        "Pizza dough",
                        "Tomato sauce",
                        "Mozzarella",
                        "Basil"
                ],
                instructions: [
                        "Prepare dough",
                        "Add toppings",
                        "Bake"
                ],
                nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "580   kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "24g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "68g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "22g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "4g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "920mg",
                        },],
                chefsTaps: [

                        "Use a pizza stone for crispier crust",
                        "Don't overload with toppings - less is more",
                        "Add basil after baking to keep it fresh",
                        "Let dough rest properly for best texture",

                ],
                isExtended: false
        },

        {
                image: "meal-5.avif",
                name: "Butter Chicken",
                description: "Creamy Indian chicken curry",
                dificulity: "Intermediate",
                nationality: "Indian",
                rate: 4.8,
                reviews: "440 reviews",
                Servings: 5,
                CookTime: "50 min",
                PrepTime: "20 min",
                ingredients: [
                        "Chicken",
                        "Tomato puree",
                        "Cream",
                        "Spices"
                ],
                instructions: [
                        "Marinate chicken",
                        "Cook sauce",
                        "Combine and simmer"
                ],
                nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "547  kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "92g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "57g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "18g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "4g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "140mg",
                        },],
                chefsTaps: [

                        "Use chicken thighs for juicier meat",
                        "Make homemade teriyaki sauce for better flavor control",
                        "Add edamame for extra protein",
                        "Meal prep by cooking rice and chicken ahead",

                ],
                isExtended: true
        },

        {
                image: "meal-6.avif",
                name: "Sushi Rolls",
                description: "Japanese rice rolls with seafood",
                dificulity: "Hard",
                nationality: "Japanese",
                rate: 4.7,
                reviews: "210 reviews",
                Servings: 4,
                CookTime: "20 min",
                PrepTime: "40 min",
                ingredients: [
                        "Sushi rice",
                        "Nori",
                        "Salmon",
                        "Cucumber"
                ],
                instructions: [
                        "Cook rice",
                        "Prepare fillings",
                        "Roll sushi"
                ],
                nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "380  kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "14g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "48g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "16g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "14g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "440mg",
                        },],
                chefsTaps: [

                        "Add vegetables in order of cooking time needed",
                        "Adjust curry powder amount to taste",
                        "Use full-fat coconut milk for creamier curry",
                        "Add protein like tofu or paneer if desired",

                ],
                isExtended: true
        },

        {
                image: "meal-7.avif",
                name: "Pad Thai",
                description: "Thai stir-fried rice noodles",
                dificulity: "Intermediate",
                nationality: "Thai",
                rate: 4.6,
                reviews: "360 reviews",
                Servings: 4,
                CookTime: "20 min",
                PrepTime: " 15 min",
                ingredients: [
                        "Rice noodles",
                        "Shrimp",
                        "Eggs",
                        "Peanuts"
                ],
                instructions: [
                        "Cook noodles",
                        "Prepare sauce",
                        "Stir-fry ingredients"
                ],
                nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "540  kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "42g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "58g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "14g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "4g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "1240mg",
                        },],
                chefsTaps: [

                        "Use chicken thighs for juicier meat",
                        "Make homemade teriyaki sauce for better flavor control",
                        "Add edamame for extra protein",
                        "Meal prep by cooking rice and chicken ahead",

                ],
                isExtended: false
        },

        {
                image: "meal-8.avif",
                name: "Moussaka",
                description: "Greek baked eggplant casserole",
                dificulity: "Intermediate",
                nationality: "Greek",
                rate: 4.8,
                reviews: "180 reviews",
                Servings: 6,
                CookTime: "70 min",
                PrepTime: "25 min",
                ingredients: [
                        "Eggplant",
                        "Ground beef",
                        "Tomatoes",
                        "Béchamel sauce"
                ],
                instructions: [
                        "Cook meat",
                        "Prepare eggplant",
                        "Layer and bake"
                ],
                nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "540  kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "42g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "58g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "14g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "4g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "1240mg",
                        },],
                chefsTaps: [

                        "Use chicken thighs for juicier meat",
                        "Make homemade teriyaki sauce for better flavor control",
                        "Add edamame for extra protein",
                        "Meal prep by cooking rice and chicken ahead",

                ],

                isExtended: true
        },

        {
                image: "meal-9.avif",
                name: "Fish and Chips",
                description: "British fried fish with potatoes",
                dificulity: "Easy",
                nationality: "British",
                rate: 4.5,
                reviews: "270 reviews",
                Servings: 4,
                CookTime: "25 min",
                PrepTime: "10 min",
                ingredients: [
                        "White fish",
                        "Potatoes",
                        "Flour",
                        "Oil"
                ],
                instructions: [
                        "Prepare batter",
                        "Fry fish",
                        "Cook chips"
                ],
                nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "600 kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "54g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "78g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "38g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "15g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "320mg",
                        },],
                chefsTaps: [

                        "Don't overcook shrimp - they cook very quickly",
                        "Use good quality white wine for best flavor",
                        "Toss pasta in sauce for maximum flavor absorption",
                        "Add extra lemon for bright, fresh taste",


                ],

                isExtended: false
        },

        {
                image: "meal-10.avif",
                name: "Paella",
                description: "Spanish rice dish with seafood",
                dificulity: "Hard",
                nationality: "Spanish",
                rate: 4.9,
                reviews: "390 reviews",
                Servings: 6,
                CookTime: "60 min",
                PrepTime: "30 min",
                ingredients: [
                        "Rice",
                        "Shrimp",
                        "Mussels",
                        "Saffron"
                ],
                instructions: [
                        "Cook seafood",
                        "Prepare rice",
                        "Combine and simmer"
                ], nutrition: [
                        {
                                icon: "fa-fire",
                                name: "Calories",
                                number: "680 kcal",
                        },
                        {
                                icon: "fa-dumbbell",
                                name: "Protein",
                                number: "82g",
                        },
                        {
                                icon: "fa-wheat-awn",
                                name: "Carbohydrates",
                                number: "88g",
                        },
                        {
                                icon: "fa-droplet",
                                name: "Fat",
                                number: "98g",
                        },
                        {
                                icon: "fa-seedling",
                                name: "Fiber",
                                number: "10g",
                        },
                        {
                                icon: "fa-cube",
                                name: "Sodium",
                                number: "520mg",
                        },],
                chefsTaps: [
                        "Rinse quinoa well to remove bitter coating",
                        "Let quinoa cool before adding fresh ingredients",
                        "Make extra tahini dressing - it keeps well in the fridge",
                        "Add grilled chicken or chickpeas for extra protein",
                ],

                isExtended: true,
        }
];

var mealName = document.querySelector("h2");

var mealImg = document.getElementById("mealImg");
var prepTime = document.getElementById("prepTime");
var cookTime = document.getElementById("cookTime");
var servings = document.getElementById("servings");
var difficulity = document.getElementById("difficulity");
var nationality = document.getElementById("nationality");
var mealDesc = document.getElementById("mealDesc");
var rate = document.getElementById("rate");
var reviews = document.getElementById("reviews");
var ingredients = document.getElementById("ingredients");
var instructions = document.getElementById("instructions");
var nutrition = document.getElementById("nutrition");
var tips = document.getElementById("tips");
var extended = document.getElementById("extended")
var random, oldIndex;


function generateIndex() {
        do {
                random = Math.floor(Math.random() * meals.length);


        } while (random == oldIndex);
        oldIndex = random;

        mealName.innerHTML = meals[random].name;
        prepTime.innerHTML = meals[random].PrepTime;
        cookTime.innerHTML = meals[random].CookTime;
        servings.innerHTML = meals[random].Servings;
        difficulity.innerHTML = meals[random].dificulity;
        nationality.innerHTML = meals[random].nationality;
        mealDesc.innerHTML = meals[random].description;
        rate.innerHTML = meals[random].rate;
        reviews.innerHTML = meals[random].reviews;
        mealImg.src = `./images/${meals[random].image}`

        getIngredients();
        getInstructions();
        getNutrition();
        getTaps();
        isExtended();

}
function getIngredients() {
        var cartona = "";
        for (var i = 0; i < meals[random].ingredients.length; i++) {
                cartona += `<li class="list-unstyled py-2 ">
                                <span class="color-circle rounded-circle me-2 py-1 px-2 text-white"> ${i + 1}</span>
                                <span>${meals[random].ingredients[i]}</span>
                        </li>`
        }
        ingredients.innerHTML = cartona
}

function getInstructions() {
        var cartona = ""
        for (var i = 0; i < meals[random].instructions.length; i++) {
                cartona += `<li class="list-unstyled pb-4 ">
                                <span class="color-circle rounded-4 me-2 fs-5   py-2 px-3 text-white">${i + 1}</span>
                                                <span class="text-muted fs-6 fw-medium">
                                                ${meals[random].instructions[i]}
                                                </span>
                        </li>`
        }
        instructions.innerHTML = cartona
}

function getNutrition() {
        var cartona = ""
        for (var i = 0; i < meals[random].nutrition.length; i++) {
                cartona += `
                                                        <div
                                        class="d-flex bg-body-tertiary justify-content-between  my-3  my-3 p-3 rounded-4">
                                        <div>
                                                <span class="rounded-3 me-2   bg-orang-light py-2 px-1 "><i
                                                        class="${meals[random].nutrition[i].icon}  text-Orang fa-solid"></i></span>
                                                <span class="text-gray-700">${meals[random].nutrition[i].name}</span>
                                        </div>
                                        <span class="fw-medium"> ${meals[random].nutrition[i].number}</span>
                                        </div>
                
                
                `
        }
        nutrition.innerHTML = cartona

}

function getTaps() {
        var cartona = "";
        for (var i = 0; i < meals[random].chefsTaps.length; i++) {
                cartona += `
                                                <div
                                        class=" bg-color   my-3  my-3 p-3 rounded-4 border-warning  border-start border-5 ">
                                        <div>
                                                <span class="rounded-circle me-2 bg-amber-600  fs-5  "><i
                                                        class="fa-check text-white-50  fa-solid"></i></span>
                                                <p class="text-muted d-inline">
                                                ${meals[random].chefsTaps[i]}
                                                </p>
                                        </div>
                                        </div>
        
        `
        }
        tips.innerHTML = cartona
}
function isExtended() {
        var cook = Number(cookTime.innerHTML.replace(/\D/g, ""));
        var prep = Number(prepTime.innerHTML.replace(/\D/g, ""));

        var totalTime = cook + prep
        var cartona = ""
        if (totalTime>= 45) {
                cartona += `
        <div class="bg-red-50  my-3  my-3 p-3 rounded-4 border-danger  border-start border-5 ">
                                <div>
                                <span><i class="fa-triangle-exclamation red-600  fa-solid"></i></span>
                                <p class="text-danger fw-bold d-inline">Extended Preparation Time
                                </p>
                                <p class="p-red">This recipe requires more than 45 minutes to prepare. Plan
                                        accordingly!
                                </p>
                                </div>
                                </div>`
                        }
        extended.innerHTML = cartona


}
