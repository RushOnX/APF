// Configuration partagée par le site public et l'espace admin.
// Ces valeurs sont utilisées par défaut pour savoir où lire/écrire data.json sur GitHub.
// Modifiables depuis l'espace admin (bouton "Paramètres du dépôt") sans toucher au code.
window.APF_CONFIG = {
  owner: "RushOnX",
  repo: "APF",
  branch: "claude/digital-resources-site-rce6ud",
  dataPath: "data/data.json",

  // Le vrai token GitHub (droit d'écriture sur le dépôt) est stocké ICI, chiffré avec
  // le mot de passe éditeur choisi par le propriétaire du site. Personne ne peut s'en
  // servir sans connaître ce mot de passe (voir l'onglet "Générer les identifiants"
  // dans l'espace admin). Tant que ce champ est `null`, l'espace admin est en lecture
  // seule et affiche les instructions de configuration initiale.
  encryptedToken: {
    salt: "ug7vVrkjyaVdSzQpGEbHfA==",
    iv: "AERCMUeme8ijA95y",
    cipher: "hklXaq1w8QNjTWbai8ze8JJC498u62D992zUReuqwJJ9BwO5Y/Of62kmR2yadnDRPRYV0t+a4vRSQp85a7/qTpVt11mQqehAJ1atdPLIc1/MKmk/iMSqSlmi1OWD6QRQcBQmjoQe8xF1n6UwwA==",
  },
};
