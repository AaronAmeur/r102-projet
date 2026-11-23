    const bouton = document.querySelector(".style-button");
    const stylePrincipal = document.querySelector("#style-principal");
    const styleAlternatif = document.querySelector("#style-alt");

    const styleChoisi = localStorage.getItem("styleChoisi") === "alternatif";
    stylePrincipal.disabled = styleChoisi;
    styleAlternatif.disabled = !styleChoisi;

    if (bouton) {
        bouton.addEventListener("click", () => {
            const activerAlternatif = styleAlternatif.disabled;

            styleAlternatif.disabled = !activerAlternatif;
            stylePrincipal.disabled = activerAlternatif;
            localStorage.setItem(
                "styleChoisi",
                activerAlternatif ? "alternatif" : "principal"
            );
        });
    }
