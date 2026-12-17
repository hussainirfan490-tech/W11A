// Create three food objects

let pizza = {
    name: "Pizza",
    description: "Delicious cheese pizza",
    image_url: "https://placehold.co/300x200?text=Pizza"
};

let burger = {
    name: "Burger",
    description: "Tasty beef burger",
    image_url: "https://placehold.co/300x200?text=Burger"
};

let pasta = {
    name: "Pasta",
    description: "Creamy Italian pasta",
    image_url: "https://placehold.co/300x200?text=Pasta"
};


// Function to save selection in cookie

function saveSelection(food) {

    let foodJSON = JSON.stringify(food);

    document.cookie = "selection=" +
        encodeURIComponent(foodJSON) +
        "; path=/; SameSite=Lax";

    document.getElementById("message").textContent =
        food.name + " has been selected!";
}


// Pizza button

document.getElementById("pizza").addEventListener("click", function() {

    saveSelection(pizza);

});


// Burger button

document.getElementById("burger").addEventListener("click", function() {

    saveSelection(burger);

});


// Pasta button

document.getElementById("pasta").addEventListener("click", function() {

    saveSelection(pasta);

});
