
function showExperience( {
  <h2>Experience</h2>
});

  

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

