console.log("profile.js loaded");

import {
    initializeField,
    getCurrentCharacter,
    saveCharacter,
    loadField,
    saveField,
    setupAutoSave,
    getCurrentProfession
} from "./characterUtils.js";


/* ========================
    SECTION RENDERERS
=========================== */ 

/* ------------------------
    Physical Section
--------------------------- */ 

function showPhysical() {

    console.log("showPhysical running");

    document.getElementById("contentArea").innerHTML = `

        <h2>Physical</h2>

        <div class="physical-grid">

            <label for="charName">Character Name</label>
            <input type="text" id="charName">
    
            <label for="charSpecies">Species / Kin</label>
            <input type="text" id="charSpecies">
    
            <label for="charGender">Gender</label>
            <input type="text" id="charGender">
    
            <label for="charHeight">Height</label>
            <input type="text" id="charHeight">
    
            <label for="charWeight">Weight</label>
            <input type="text" id="charWeight">
    
            <label for="charSkin">Skin Colour</label>
            <input type="text" id="charSkin">
    
            <label for="charHair">Hair Colour</label>
            <input type="text" id="charHair">

        </div>

    `;

    initializeField("charName");

    initializeField("charSpecies");
   
    initializeField("charGender");
    
    initializeField("charHeight");
    
    initializeField("charWeight");
    
    initializeField("charSkin");
    
    initializeField("charHair");

}

/* ------------------------
    Profession Section
--------------------------- */

function showProfession() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Profession</h2>
        <p>Profession section.</p>
        
        <label for="currentProfession">Current Profession</label>
        <input type="text" id="currentProfession">

        <button id="addProfessionBtn">
            Add Profession
        </button>

        <h3>Profession History</h3>

        <ul id="professionHistory"></ul>
        
    `;

    loadProfessionHistory();

    document
        .getElementById("addProfessionBtn")
        .addEventListener(
            "click",
            addProfession
        );
}

function addProfession() {

    const profession =
        document
            .getElementById("currentProfession")
            .value
            .trim();

    if (!profession) return;

    const key =
        localStorage.getItem("currentCharacter");

    if (!key) return;

    const character =
        JSON.parse(
            localStorage.getItem(key)
        ) || {};

    if (!character.professions) {

        character.professions = [];

    }

    character.professions.push(
        profession
    );

    localStorage.setItem(
        key,
        JSON.stringify(character)
    );

    document
        .getElementById("currentProfession")
        .value = "";

    loadProfessionHistory();

}

function loadProfessionHistory() {

    const key =
        localStorage.getItem("currentCharacter");

    if (!key) return;

    const character =
        JSON.parse(
            localStorage.getItem(key)
        ) || {};

    const history =
        character.professions || [];

    const historyList =
        document.getElementById(
            "professionHistory"
        );

    historyList.innerHTML = "";

    [...history]
    .reverse()
    .forEach((profession, reversedIndex) => {

        const actualIndex =
            history.length - 1 - reversedIndex;

        const li =
            document.createElement("li");

        li.innerHTML = `
            ${profession}
            <button
                class="deleteProfessionBtn"
                data-index="${actualIndex}">
                Delete
            </button>
        `;

        li.querySelector(".deleteProfessionBtn")
            .addEventListener("click", () => {

                deleteProfession(
                    actualIndex
                );

            });

        historyList.appendChild(li);

    });

}

function deleteProfession(index) {

    const key =
        localStorage.getItem("currentCharacter");

    if (!key) return;

    const character =
        JSON.parse(
            localStorage.getItem(key)
        ) || {};

    character.professions =
        character.professions || [];

    character.professions.splice(
        index,
        1
    );

    localStorage.setItem(
        key,
        JSON.stringify(character)
    );

    loadProfessionHistory();

}

/* ------------------------
    Biography Section
--------------------------- */

function showBiography() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Biography</h2>
        <p>Biography section.</p>
    `;
}

/* ------------------------
    Family Section
--------------------------- */

function showFamily() {

    document.getElementById("contentArea").innerHTML = `
        <h2>Family</h2>
        <p>Family section.</p>
    `;
}

/* ------------------------
    History Section
--------------------------- */

function showHistory() {

    document.getElementById("contentArea").innerHTML = `
        <h2>History</h2>
        <p>History section.</p>
    `;
}

/* ========================
    SECTION HANDLERS
=========================== */

const sectionHandlers = {

    physical: showPhysical,

    profession: showProfession,

    biography: showBiography,

    family: showFamily,

    history: showHistory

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
        showPhysical();

    }
);

/* ========================
    DATA LOADING
=========================== */
    
function loadPhysicalData() {

/*-------------------------
    Remove and replaced code
    
    const key =
        localStorage.getItem("currentCharacter");

    if (!key) return;

    const character =
        JSON.parse(
            localStorage.getItem(key)
        ) || {};
        
--------------------------- */

    const character = 
        getCurrentCharacter();
    
    document.getElementById("charName").value =
        character.name || "";

    document.getElementById("charSpecies").value =
        character.species || "";

    document.getElementById("charGender").value =
        character.gender || "";

    document.getElementById("charHeight").value =
        character.height || "";

    document.getElementById("charWeight").value =
        character.weight || "";

    document.getElementById("charSkin").value =
        character.skin || "";

    document.getElementById("charHair").value =
        character.hair || "";
}

/* ========================
    AUTO SAVE
===========================
    
function setupAutoSave() {

    const key =
        localStorage.getItem("currentCharacter");

    if (!key) return;

    const fields = {

        charName: "name",
        charSpecies: "species",
        charGender: "gender",
        charHeight: "height",
        charWeight: "weight",
        charSkin: "skin",
        charHair: "hair"

    };

    Object.keys(fields).forEach(id => {

        const input =
            document.getElementById(id);

        if (!input) return;

        input.addEventListener(
            "input",
            () => {

                saveField(
                    key,
                    fields[id],
                    input.value
                );

            }
        );

    });

} */

/* -------------------
    SAVE FIELD
---------------------- 

function saveField(
    key,
    field,
    value
) {

    const character =
        JSON.parse(
            localStorage.getItem(key)
        ) || {};

    character[field] =
        value.trim();

    localStorage.setItem(
        key,
        JSON.stringify(character)
    );

}*/
