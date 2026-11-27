import { useState, useContext, useEffect } from "react";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../StudentForm.jsx";
import { StudentContext } from "../context/StudentContext";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService";

function Etudiants() {
  const [filtreFiliere, setFiltreFiliere] = useState("");
  const { etudiants, setEtudiants } = useContext(StudentContext);
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStudents() {
      try {
        setLoading(true);
        setError("");

        const data = await getStudents();
        setEtudiants(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadStudents();
  }, [setEtudiants]);

  async function ajouterEtudiant(nouvelEtudiant) {
    try {
      const etudiantAjoute = await addStudent(nouvelEtudiant);
      setEtudiants((anciens) => [...anciens, etudiantAjoute]);
    } catch (error) {
      setError(error.message);
    }
  }

  async function supprimerEtudiant(id) {
    try {
      await deleteStudent(id);
      setEtudiants((anciens) =>
        anciens.filter((etudiant) => etudiant.id !== id)
      );
    } catch (error) {
      setError(error.message);
    }
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
  }

  async function enregistrerModification(etudiantModifie) {
    try {
      const etudiantMisAJour = await updateStudent(
        etudiantAModifier.id,
        etudiantModifie
      );

      setEtudiants((anciens) =>
        anciens.map((etudiant) =>
          etudiant.id === etudiantMisAJour.id ? etudiantMisAJour : etudiant
        )
      );

      setEtudiantAModifier(null);
    } catch (error) {
      setError(error.message);
    }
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

        {loading && <p>Chargement...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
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
        )}
      </main>
    </>
  );
}

export default Etudiants;
