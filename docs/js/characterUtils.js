
/* =================================
     CURRENT CHARACTER PROFESSION
==================================== */     

function getCurrentProfession(character) {

    if (
        !character.professions ||
        character.professions.length === 0
    ) {
        return "";
    }

    return character.professions.at(-1);

}
