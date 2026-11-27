import "./StudentForm.css";
import "./App.css";
import { useState } from "react";
function StudentForm({
  onAjouterEtudiant,
  etudiantAModifier,
  onModifierEtudiant,
}) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.anneeEtude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");
  const [erreurs, setErreurs] = useState({});

  function validerFormulaire() {
    const nouvellesErreurs = {};
    if (!nom.trim()) {
      nouvellesErreurs.nom = "Nom est obligatoire";
    }
    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Prénom est obligatoire";
    }
    if (!email.trim()) {
      nouvellesErreurs.email = "Email est obligatoire";
    }
    if (!telephone.trim()) {
      nouvellesErreurs.telephone = "Téléphone est obligatoire";
    }
    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validerFormulaire()) {
      return;
    }

    const nouvelEtudiant = {
      nom,
      prenom,
      email,
      telephone,
      filiere,
      anneeEtude,
      groupe,
      ville,
      image,
    };

    if (etudiantAModifier) {
      onModifierEtudiant({
        ...etudiantAModifier,
        ...nouvelEtudiant,
      });
    } else {
      console.log("nouvel étudiant ajouté:", nouvelEtudiant);
      onAjouterEtudiant(nouvelEtudiant);
    }
  }

  return (
    <div className="student-form">
      <h2>
        {etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un étudiant"}
      </h2>
      <form onSubmit={handleSubmit} className="student-form" noValidate>
        <label htmlFor="nom">nom :</label><br />
        <input value={nom} onChange={(e)=>setNom(e.target.value)} type="text" id="nom" name="nom" required /><br />
        {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
        <label htmlFor="prenom">prenom :</label><br />
        <input value={prenom} onChange={(e)=>setPrenom(e.target.value)} type="text" id="prenom" name="prenom" required /><br />
        {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
        <label htmlFor="email">email :</label><br />
        <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" id="email" name="email" required /><br />
        {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
        <label htmlFor="telephone">telephone :</label><br />
        <input value={telephone} onChange={(e)=>setTelephone(e.target.value)} type="tel" id="telephone" name="telephone" required /><br />
        {erreurs.telephone && <p className="error-msg">{erreurs.telephone}</p>}
        <label htmlFor="filiere">filiere :</label><br />
        
        <select value={filiere} onChange={(e)=>setFiliere(e.target.value)} id="filiere" name="filiere" required><br />
            <option value="Genie logiciel">Genie logiciel</option>
            <option value="LCS">LCS</option>
            <option value="IOT">IOT</option>
            <option value="LCE">LCE</option>
            <option value="IRS">IRS</option>
        </select><br />
        <label htmlFor="anneeEtude">anneeEtude :</label><br />
        <input value={anneeEtude} onChange={(e)=>setAnneeEtude(e.target.value)} type="number" id="anneeEtude" name="anneeEtude" required /><br />
        <label htmlFor="groupe">groupe :</label><br />
        <input value={groupe} onChange={(e)=>setGroupe(e.target.value)} type="text" id="groupe" name="groupe" required /><br />
        <label htmlFor="ville">ville :</label><br />
        <input value={ville} onChange={(e)=>setVille(e.target.value)} type="text" id="ville" name="ville" required /><br />
        <label htmlFor="image">image :</label><br />
        <input 
        
        onChange={(e)=>{
            const fichier   = e.target.files[0];
            if (fichier) {
                setImage(URL.createObjectURL(fichier));
            } 
         }} type="file" accept="image/*" /><br /><br/>
        <button className="btn-add" type="submit">
          {etudiantAModifier ? "Modifier" : "+ Ajouter un étudiant"}
        </button>
        

    </form> </div>
    )
}
export default StudentForm;