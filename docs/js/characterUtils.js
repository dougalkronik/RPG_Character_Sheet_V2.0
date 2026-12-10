/* =================================
   FIELD INITIALIZATION
==================================== */

export function initializeField(
    fieldId,
    propertyName = fieldId
) {
    loadField(
        fieldId,
        propertyName
    );

    setupAutoSave(
        fieldId,
        propertyName
    );
}

/* =================================
   CURRENT CHARACTER
==================================== */

export function getCurrentCharacter() {

    const key =
        localStorage.getItem(
            "currentCharacter"
        );

    if (!key) {
        return null;
    }

    return JSON.parse(
        localStorage.getItem(key)
    );
}

export function saveCharacter(character) {

    const key =
        localStorage.getItem(
            "currentCharacter"
        );

    if (!key) {
        return;
    }

    localStorage.setItem(
        key,
        JSON.stringify(character)
    );
}

/* =================================
   FIELD HELPERS
==================================== */

export function loadField(
    fieldId,
    propertyName
) {

    const character =
        getCurrentCharacter();

    if (!character) {
        return;
    }

    const field =
        document.getElementById(
            fieldId
        );

    if (!field) {
        return;
    }

    field.value =
        character[propertyName] ?? "";
}

export function saveField(
    fieldId,
    propertyName
) {

    const character =
        getCurrentCharacter();

    if (!character) {
        return;
    }

    const field =
        document.getElementById(
            fieldId
        );

    if (!field) {
        return;
    }

    character[propertyName] =
        field.value;

    saveCharacter(character);
}

export function setupAutoSave(
    fieldId,
    propertyName
) {

    const field =
        document.getElementById(
            fieldId
        );

    if (!field) {
        return;
    }

    field.addEventListener(
        "input",
        () => {
            saveField(
                fieldId,
                propertyName
            );
        }
    );
}

/* =================================
   PROFESSIONS
==================================== */

export function getCurrentProfession(
    character
) {

    if (
        !character ||
        !character.professions ||
        character.professions.length === 0
    ) {
        return "";
    }

    return character.professions.at(-1);
}
