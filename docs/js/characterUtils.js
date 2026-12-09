
/* =================================
     CURRENT CHARACTER
==================================== */     

function getCurrentCharacter() {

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

function saveCharacter(character) {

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
     CURRENT CHARACTER PROFESSION
==================================== */

function getCurrentProfession(character) {

    if (
        !character ||
        !character.professions ||
        character.professions.length === 0
    ) {
        return "";
    }

    return character.professions.at(-1);

}
