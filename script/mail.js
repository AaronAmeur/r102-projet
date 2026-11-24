document.getElementById("avis-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const prenom = document.getElementById("prenom").value;
    const nom = document.getElementById("nom").value;
    const sexe = document.querySelector('input[name="sexe"]:checked');
    const commentaire = document.getElementById("commentaire").value;

    const destinataire = "contact@kebab-market.fr";
    const sujet = "Kebab Market : nouveau avie";

    const message =
        "Nouvel avis\n" +
        "Prénom : " + prenom + "\n" +
        "Nom : " + nom + "\n" +
        "Sexe : " + (sexe ? sexe.value : "Non renseigné") + "\n\n" +
        "Commentaire :\n" + commentaire;

    const lien = "mailto:" + destinataire +
        "?subject=" + encodeURIComponent(sujet) +
        "&body=" + encodeURIComponent(message);

    window.location.href = lien;
});