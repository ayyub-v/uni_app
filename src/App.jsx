import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import Footer from "./components/Footer.jsx";
import ayoubImage from "./assets/ayoub.jpg";
import studentImage from "./assets/student.jpg";
import StudentForm from "./StudentForm.jsx";
function App() {
  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      prenom: "Ayoub",
      nom: "Ben Slama",
      email: "ayoubenslama58@gmail.com",
      telephone: "+216 58 000 000",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 2 A",
      ville: "Ariana",
      image: ayoubImage,
    },
    {
      id: 2,
      prenom: "Slim",
      nom: "Boubaker",
      email: "slimboubaker@gmail.com",
      telephone: "+216 99 999 999",
      filiere: "",
      anneeEtude: "2ème année",
      groupe: "GLSI 2",
      ville: "Mahdia",
      image: studentImage,
    },
    {
      id: 3,
      prenom: "Sarra",
      nom: "Trabelsi",
      email: "sarra.trabelsi@gmail.com",
      telephone: "+216 11 111 111",
      filiere: "Licence Computer Science",
      anneeEtude: "1ère année",
      groupe: "LCS 1",
      image: studentImage,
    },
    {
      id: 4,
      prenom: "Mariem",
      nom: "Khalfallh",
      email: "mariem.khalfallah@gmail.com",
      telephone: "+216 27 567 890",
      filiere: "Licence Business Computing",
      anneeEtude: "2ème année",
      groupe: "LBC 2",
      image: studentImage,
    },
  ]);

  const [filtreFiliere, setFiltreFiliere] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function ajouterEtudiant(nouvelEtudiant) {
    const etiudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };
    setEtudiants((ancientEtudiants)=>[...ancientEtudiants, etiudiantAvecId]);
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
    <div className="app">
      <Header />
      <Navbar />
      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={enregistrerModification}
      />
      <main className="main-content">
        <div className="toolbar">
          {/* <div className="actions">
            <button className="btn-add" onClick={ajouterEtudiant}>
              + Ajouter un étudiant
            </button>
          </div> */}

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

      <Footer />
    </div>
  );
}
export default App;
