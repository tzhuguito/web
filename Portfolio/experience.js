document.addEventListener("DOMContentLoaded", () =>{

    const descriptions = {
        "hesperie.jpg": "Travail en Plonge, en restauration, au service à la personne, developpant le travail en équipe ainsi que l'écoute par rapport aux résidents",
        "credit.webp" :"Réalisé en 2023, découverte des différents métiers de l'informatique : développement WEB, Cybersécurité, Architecte réseaux...",
        "forever.png" : "Réalisé en 2021, recherche de développement de différentes stratégies afin d'atteindre plus de monde sur les réseaux",

    };
    const zone = document.getElementById("description-text");
    document.addEventListener("click", (e) => {
        const nom = e.target.getAttribute("src");
        zone.textContent = descriptions[nom] || null;
    })
});