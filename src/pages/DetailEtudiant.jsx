import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find(
    (etudiant) => String(etudiant.id) === String(id)
  );

  if (!etudiant) {
    return (
      <section className="detail-etudiant">
        <h2>Étudiant introuvable !</h2>
        <Link className="retour-link" to="/etudiants">
          ← Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-etudiant">
      <Link className="retour-link" to="/etudiants">
        ← Retour à la liste
      </Link>

      <h2>Détails de l'étudiant</h2>

      <img src={etudiant.image} alt="Photo de l'étudiant" />
      <p>Nom : {etudiant.nom}</p>
      <p>Prénom : {etudiant.prenom}</p>
      <p>Email : {etudiant.email}</p>
      <p>Téléphone : {etudiant.telephone}</p>
      <p>Filière : {etudiant.filiere}</p>
      <p>Année : {etudiant.anneeEtude}</p>
      <p>Groupe : {etudiant.groupe}</p>
      <p>Ville : {etudiant.ville || "Non renseignée"}</p>
    </section>
  );
}

export default DetailEtudiant;
