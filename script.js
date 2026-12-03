document.getElementById("btn").addEventListener("click", function () {
  let somme = 0;

  for (let i = 1; i <= 7; i++) {
    let valeur = parseFloat(document.getElementById("note" + i).value);
    if (isNaN(valeur) || valeur < 0 || valeur > 20) {
      document.getElementById("resultat").textContent = "Veuillez entrer 7 notes valides (0 à 20).";
      document.getElementById("resultat").style.color = "orange";
      return;
    }
    somme += valeur;
  }

  let moyenne = (somme / 7).toFixed(2);
  let resultat = document.getElementById("resultat");

  if (moyenne >= 10) {
    resultat.textContent = "Moyenne : " + moyenne + "/20 - Validé";
    resultat.style.color = "green";
  } else {
    resultat.textContent = "Moyenne : " + moyenne + "/20 - Rattrapage";
    resultat.style.color = "red";
  }
});