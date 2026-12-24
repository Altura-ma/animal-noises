# Faune Live

[Application mobile](https://animal-noises.vercel.app/) en français. Le traitement est local. Le manifeste et le service worker permettent un rechargement hors ligne après installation. Pour le micro, servir en HTTPS ou sur localhost.

## Essayer

Dans Discussion, démarrer une session et garder la page visible. Les cinq premières secondes servent de point de comparaison. Le journal rapproche cette période des cinq secondes qui suivent la première lecture, avec la même exclusion initiale de 240 ms. Ce constat est descriptif. Le bruit, les échos, un second animal et la sélection du moment de lecture peuvent tous modifier les résultats.

Dans Bibliothèque, corriger une étiquette ajoute un exemple local. La lecture automatique d’un clip personnel demande une autorisation distincte, réinitialisée lors d’une correction ou d’un import. Sauvegarder le fichier .faune dans un espace privé pour conserver les sons, les corrections et les journaux. Les données de site peuvent être effacées.

## Méthode et limites

L’application calcule localement une empreinte de 192 valeurs sur le PCM mono. Une FFT de 512 points avec fenêtre de Hann alimente 32 filtres triangulaires sur une échelle mel. Six segments temporels des trames actives sont agrégés et normalisés. Le score combine similarité cosinus (82 %), proximité de la fréquence dominante (13 %) et durée (5 %). La comparaison porte sur les exemples récents du profil. Les règles de rejet, les seuils et les niveaux de confiance sont heuristiques et non calibrés.

Les corrections priment sur les classes initiales en cas de ressemblance suffisante. Les sons inconnus et alarmes sont exclus du choix automatique de clips personnels. Les légendes humoristiques sont des textes de fiction indépendants du classement. Aucun diagnostic, décodage de langage ou identification individuelle.

## Références étudiées

- [AVES et BirdAVES](https://github.com/earthspecies/aves) et [Earth Species Library](https://github.com/earthspecies/library) pour les représentations acoustiques et les jeux de données.
- [bird-song](https://github.com/srivatsav-kannan/bird-song) pour la reconnaissance en ensemble ouvert.
- [birdify](https://github.com/antonimarek/birdify) et [Bird-Song-Classification](https://github.com/AdityaDutt/Bird-Song-Classification) pour les spectrogrammes et comparaisons de sons.
- [BarkVTrace](https://github.com/DuyPham72/BarkVTrace-AudioVisualAI-PyTorch) pour l’attribution audiovisuelle, hors du périmètre de cette application audio.

Aucun poids BirdNET ou BirdAVES ni enregistrement de corpus externe intégré. Les exemples de serin sont des simulations générées avec Sound.

## Décoder un contexte

Dans Décoder, consigner un fait observable par extrait, y compris les moments de repos. L’application ne déduit ni le sexe ni l’identité d’un individu. Les observations sont partagées à l’intérieur du profil sélectionné. Les sauvegardes locales incluent le champ facultatif `scene`.

Le décodeur écarte les captures à moins de 60 secondes du son étudié. Il conserve parmi les 80 dernières annotations éligibles les exemples à au moins 80 % de ressemblance, en privilégiant la meilleure correspondance entre observations distantes de moins de 60 secondes. Un contexte est proposé à partir de trois exemples concordants représentant au moins 75 % des exemples retenus. Les prédictions ne sont jamais réutilisées comme annotations. Les chiffres décrivent les exemples saisis, avec un risque de biais de sélection. Ces règles expérimentales ne constituent pas une traduction.

## Essai exploratoire en deux sens

Décoder → Lancer un essai. La première vocalisation admissible fixe la prédiction du contexte, masquée jusqu’à la saisie de l’observation. Le contexte déclaré est conservé séparément pour l’évaluation et sert aux prédictions futures. Le groupe expérimental est tiré à pile ou face pour chaque essai. Une lecture du premier signal du profil ou un silence de même durée suit une pause. Les deux conditions excluent les 240 premières millisecondes après la lecture et comptent les vocalisations détectées jusqu’à 5 secondes. Un essai ne recommence jamais tout seul.

L’observateur peut entendre la condition. Les répétitions ne sont pas indépendantes et les bruits ambiants peuvent interférer. Les résultats décrivent des associations et une réactivité potentielle. Ils ne suffisent pas à établir un sens partagé ou une communication intentionnelle. Garder les conditions stables et ne pas insister si l’animal ne participe pas. Les essais sont intégrés aux clips dans la sauvegarde et disposent de leur propre export CSV.
