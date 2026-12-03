import { useState, useContext } from "react";
import "./Etudiants.css";
import StudentCard from "../component/Studentcard";
import StudentForm from "../component/StudentForm";
import { StudentContext } from "../context/StudentContext";
function Etudiants() {
  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = { ...nouvelEtudiant, id: Date.now() };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((e) => (e.id === etudiantModifie.id ? etudiantModifie : e))
    );
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }


  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants">
      <h1>Gestion des étudiants</h1>

      <button className="btn-toggle" onClick={() => setAfficherFormulaire(!afficherFormulaire)}>
        {afficherFormulaire ? "×" : "Ajouter un étudiant"}
      </button>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      <input
        className="recherche"
        type="text"
        placeholder="Rechercher par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            {...etudiant}
            onSupprimer={supprimerEtudiant}
            onModifier={() => modifierEtudiant(etudiant)}
          />
        ))}
      </div>
    </section>
  );
}

export default Etudiants;