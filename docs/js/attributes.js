
import {
    getCurrentCharacter,
    saveCharacter,
    loadField,
    saveField,
    setupAutoSave,
    getCurrentProfession
} from "./characterUtils.js";

function showExperience() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Experience</h2>
        <p>Experience section.</p>
        
        <hr>
        <div class="experience-grid">
            <label for="expAccumulated">Accumulated</label>
            <input
                type="number"
                id="expAccumulated"
                name="expAccumulated"
                value="0"
                step="1"
            >

            <div class="form-group">
            <label for="expSpent">Spent</label>
            <input
                type="number"
                id="expSpent"
                name="expSpent"
                value="0"
                step="1"
            >
        </div>
                    
    `;

    loadField("expAccumulated");
    loadField("expSpent");

    document.getElementById("expAccumulated")
        .addEventListener("input", () => saveField("expAccumulated"));

    document.getElementById("expSpent")
        .addEventListener("input", () => saveField("expSpent"));
    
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

