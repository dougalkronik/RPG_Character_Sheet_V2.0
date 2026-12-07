document.addEventListener("DOMContentLoaded", async () => {

    const navbarContainer =
        document.getElementById("navbar-container");

    const response =
        await fetch("components/navbar.html");

    navbarContainer.innerHTML =
        await response.text();

    const currentPage =
        window.location.pathname.split("/").pop();

    document.querySelectorAll(".navbar a")
        .forEach(link => {

            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
            }
        });

    document.getElementById("closeCharacterBtn")
        .addEventListener("click", () => {

            localStorage.removeItem("selectedCharacter");

            window.location.href =
                "selection.html";
        });

});
