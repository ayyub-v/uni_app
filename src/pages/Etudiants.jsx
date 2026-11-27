import { useState, useContext } from "react";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../StudentForm.jsx";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const [filtreFiliere, setFiltreFiliere] = useState("");
  const { etudiants, setEtudiants } = useContext(StudentContext);
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function ajouterEtudiant(nouvelEtudiant) {
    const etiudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };
    setEtudiants((ancientEtudiants) => [...ancientEtudiants, etiudiantAvecId]);
  }

  function supprimerEtudiant(emailASupprimer) {
    setEtudiants(
      etudiants.filter((etudiant) => etudiant.email !== emailASupprimer)
    );
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiantModifie, id: etudiant.id }
          : etudiant
      )
    );
    setEtudiantAModifier(null);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(filtreFiliere.toLowerCase())
  );

  return (
    <>
      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={enregistrerModification}
      />
      <main className="main-content">
        <div className="toolbar">
          <div className="filter-container">
            <input
              type="text"
              className="filter-input"
              placeholder="Filtrer par filière..."
              value={filtreFiliere}
              onChange={(e) => setFiltreFiliere(e.target.value)}
            />
          </div>
        </div>

        <div className="container">
          {etudiantsFiltres.length > 0 ? (
            etudiantsFiltres.map((etudiant) => (
              <StudentCard
                key={etudiant.id}
                etudiant={etudiant}
                prenom={etudiant.prenom}
                nom={etudiant.nom}
                email={etudiant.email}
                telephone={etudiant.telephone}
                filiere={etudiant.filiere}
                anneeEtude={etudiant.anneeEtude}
                groupe={etudiant.groupe}
                ville={etudiant.ville}
                image={etudiant.image}
                onSupprimer={supprimerEtudiant}
                onModifier={modifierEtudiant}
              />
            ))
          ) : (
            <p className="no-results">Aucun étudiant trouvé pour cette filière.</p>
          )}
        </div>
      </main>
    </>
  );
}

export default Etudiants;
