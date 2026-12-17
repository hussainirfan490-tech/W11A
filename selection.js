// Function to read a cookie

function getCookie(name) {

    let cookies = document.cookie.split(";");

    for (let cookie of cookies) {

        let parts = cookie.trim().split("=");

        if (parts[0] === name) {

            return decodeURIComponent(parts.slice(1).join("="));

        }

    }

    return null;
}


// Read selection cookie

let selectedFood = getCookie("selection");

let display = document.getElementById("selectedFood");


// Check if cookie exists

if (selectedFood === null) {

    display.textContent =
        "Please go to the home page and select a food.";

} else {

    try {

        // Convert JSON string back into an object
        let food = JSON.parse(selectedFood);

        let title = document.createElement("h2");
        title.textContent = food.name;

        let description = document.createElement("p");
        description.textContent = food.description;

        let image = document.createElement("img");
        image.src = food.image_url;
        image.alt = food.name;
        image.width = 300;

        display.appendChild(title);
        display.appendChild(description);
        display.appendChild(image);

    } catch (error) {

        display.textContent =
            "Unable to read your selection. Please choose again.";

    }

}