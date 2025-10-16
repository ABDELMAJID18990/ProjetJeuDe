import React from "react";
import { useState } from "react"; 

export default function JeuDe({cache, initialiser}){
  const [face, setFace] = useState(null);
  const [compteur, setCompteur] = useState(0);
  const [fin, setFin] = useState(false);

  const jouer = () => {
    const valeur = Math.floor(Math.random() * 6) + 1;
    let c = compteur + 1;
    let fin = valeur == cache ? true : false;
    setFace(valeur);
    setCompteur(c);
    setFin(fin);
  }
  const getImage = () => {
    let image = "images/vide.png";
    switch (face) {
      case 1:
        image = "images/face1.png";
        break;
      case 2:
        image = "images/face2.png";
        break;
      case 3:
        image = "images/face3.png";
        break;
      case 4:
        image = "images/face4.png";
        break;
      case 5:
        image = "images/face5.png";
        break;
      case 6:
        image = "images/face6.png";
        break;
    }

    return image;
  }
   const handleInitialiser = () => {
    initialiser();
    setFace(null);
    setCompteur(0);
    setFin(false);
  }

  const styleImage = { width: "60px", height: "60px" };
  return (
    <div className="container">
        <h1 className="title"> Jeu de Dé Joueur 2</h1>
        
        <img src="images/Dé.PNG" />
        <h4>face:{face}</h4>
        <img src={getImage()} style={styleImage} />
        <h2>nombre d'essais:{compteur}</h2>
        { !fin && <button onClick={() => jouer()}>lancer...</button>}
       { fin && <p>Bravo vous avez trouvez la face cachée.....</p>}
       {fin && <button onClick={() => initialiser()}>Initialiser</button>}
        
      </div>

  )
}

