
function showExperience() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Experience</h2>
        <p>Experience section.</p>
        <div="experience-grid">
        <hr>

        <label>Accumulated</label>
        <input type="number" id="expAccumulated" min="0">

        <label>Spent</label>
        <input type="number" id="expSpent" min="0">
        </div>
        
    `;
}

function showPhysical_Aspects() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Physical Aspects</h2>
        <p>Physical section.</p>
    `;
}

function showMental_Aspects() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Mental Aspects</h2>
        <p>Mental section.</p>
    `;
}

function showAbilities() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Abilities</h2>
        <p>Abilities section.</p>
    `;
}

function showSkills() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Skills</h2>
        <p>Skills section.</p>
    `;
}

/* ========================
    SECTION HANDLERS
=========================== */

const sectionHandlers = {

    experience: showExperience,

    physical_aspects: showPhysical_Aspects,

    mental_aspects: showMental_Aspects,

    abilities: showAbilities,

    skills: showSkills

};

/* ========================
    PAGE SETUP
=========================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log("DOM loaded");

        document
            .querySelectorAll("[data-section]")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        const section =
                            button.dataset.section;

                        const handler =
                            sectionHandlers[section];

                        if (handler) {

                            handler();

                        }

                    }
                );

            });

        // Default section when page opens
        showExperience();

    }
);

