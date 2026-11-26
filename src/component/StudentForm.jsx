
import { useState } from "react";
import "./StudentForm.css";

function StudentForm({ onAjouter }) {

    const [nom, setNom] = useState("");
    const [prenom, setPrenom] = useState("");
    const [email, setEmail] = useState("");
    const [telephone, setTelephone] = useState("");
    const [filiere, setFiliere] = useState("");
    const [anneeEtude, setAnneeEtude] = useState("");
    const [groupe, setGroupe] = useState("");
    const [ville, setVille] = useState("");
    const [image, setImage] = useState("");

    // Gérer la sélection de la photo
    function handleImage(e) {
        const fichier = e.target.files[0];

        if (fichier) {
            setImage(URL.createObjectURL(fichier));
        }
    }

    // Envoyer les informations du formulaire
    function handleSubmit(e) {
        e.preventDefault();
        const nouvelEtudiant = {
            nom,
            prenom,
            email,
            telephone,
            filiere,
            anneeEtude,
            groupe,
            ville,
            image
        };

        onAjouter(nouvelEtudiant);
        // Vider les champs après l'ajout
        setNom("");
        setPrenom("");
        setEmail("");
        setTelephone("");
        setFiliere("");
        setAnneeEtude("");
        setGroupe("");
        setVille("");
        setImage("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="nom">Nom :</label>
            <input
                id="nom"
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                required
            />

            <label htmlFor="prenom">Prénom :</label>
            <input
                id="prenom"
                type="text"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                required
            />

            <label htmlFor="email">Email :</label>
            <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <label htmlFor="telephone">Téléphone :</label>
            <input
                id="telephone"
                type="tel"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                required
            />

            <label htmlFor="filiere">Filière :</label>
            <select
                id="filiere"
                value={filiere}
                onChange={(e) => setFiliere(e.target.value)}
                required
            >
                <option value="">Choisir une filière</option>
                <option value="GLSI">GLSI</option>
                <option value="LCE">LCE</option>
                <option value="LBS">LBS</option>
            </select>

            <label htmlFor="anneeEtude">Année d'étude :</label>
            <input
                id="anneeEtude"
                type="text"
                value={anneeEtude}
                onChange={(e) => setAnneeEtude(e.target.value)}
                required
            />

            <label htmlFor="groupe">Groupe :</label>
            <input
                id="groupe"
                type="text"
                value={groupe}
                onChange={(e) => setGroupe(e.target.value)}
                required
            />

            <label htmlFor="ville">Ville :</label>
            <input
                id="ville"
                type="text"
                value={ville}
                onChange={(e) => setVille(e.target.value)}
                required
            />

            <label htmlFor="image">Photo :</label>
            <input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImage}
            />

            {image && (
                <img
                    src={image}
                    alt="Aperçu étudiant"
                    width="100"
                />
            )}

            <button type="submit">
                Ajouter l'étudiant
            </button>

        </form>
    );
}

export default StudentForm;
