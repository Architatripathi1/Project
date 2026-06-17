const pins = [
    {
        title: "Golden Flowers",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
        desc: "Beautiful golden flowers aesthetic."
    },
    {
        title: "Pink Blossom",
        image: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7",
        desc: "Fresh pink flower inspiration."
    },
    {
        title: "Red Rose Bouquet",
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7",
        desc: "Romantic red rose bouquet."
    },
    {
        title: "Flower Bouquet",
        image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364",
        desc: "Elegant mixed flower bouquet."
    },
    {
        title: "Sunflower Decor",
        image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651",
        desc: "Bright sunflower decoration idea."
    },
    {
        title: "Lotus Pond",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        desc: "Peaceful lotus pond view."
    },
    {
        title: "Room Decor",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        desc: "Aesthetic bedroom decoration."
    },
    {
        title: "Study Setup",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
        desc: "Clean study desk setup."
    },
    {
        title: "Books",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
        desc: "Books and peaceful reading time."
    },
    {
        title: "Cafe Aesthetic",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
        desc: "Coffee and cozy cafe vibes."
    }
];

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("searchInput");
const createBtn = document.getElementById("createBtn");
const popup = document.getElementById("popup");

function displayPins(pinList) {
    gallery.innerHTML = "";

    pinList.forEach((pin) => {
        const card = document.createElement("div");
        card.className = "pin-card";

        card.innerHTML = `
            <button class="save-btn">Save</button>
            <img src="${pin.image}" alt="${pin.title}">
            <div class="pin-info">
                <h3>${pin.title}</h3>
                <p>${pin.desc}</p>
            </div>
        `;

        const saveButton = card.querySelector(".save-btn");

        saveButton.addEventListener("click", function(event) {
            event.stopPropagation();

            if (saveButton.innerText === "Save") {
                saveButton.innerText = "Saved";
                saveButton.style.background = "black";
            } else {
                saveButton.innerText = "Save";
                saveButton.style.background = "#e60023";
            }
        });

        card.addEventListener("click", function() {
            alert(pin.title + "\n\n" + pin.desc);
        });

        gallery.appendChild(card);
    });
}

searchInput.addEventListener("input", function() {
    const searchValue = searchInput.value.toLowerCase();

    const filteredPins = pins.filter((pin) => {
        return pin.title.toLowerCase().includes(searchValue) ||
               pin.desc.toLowerCase().includes(searchValue);
    });

    displayPins(filteredPins);
});

createBtn.addEventListener("click", function() {
    popup.style.display = "flex";
});

function closePopup() {
    popup.style.display = "none";
}

function addPin() {
    const title = document.getElementById("pinTitle").value;
    const image = document.getElementById("pinImage").value;
    const desc = document.getElementById("pinDesc").value;

    if (title === "" || image === "" || desc === "") {
        alert("Please fill all fields");
        return;
    }

    const newPin = {
        title: title,
        image: image,
        desc: desc
    };

    pins.unshift(newPin);
    displayPins(pins);

    document.getElementById("pinTitle").value = "";
    document.getElementById("pinImage").value = "";
    document.getElementById("pinDesc").value = "";

    closePopup();
}

displayPins(pins);