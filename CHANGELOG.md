# Versions publiques

## v0.27.0-rc.12 — 22 décembre 2026

Dans **Écriture**, deux actions permettent de réutiliser les tags OpenPrintTag.

- **Copier un tag** transfère ses données vers un autre tag compatible. OPT Station présente un aperçu avant l’écriture, attribue à la copie un nouvel identifiant de bobine et vérifie le résultat par relecture.
- **Effacer un tag** affiche l’identifiant du tag et demande une confirmation. Après l’effacement, OPT Station relit le tag pour vérifier qu’il est vierge et prêt à être réutilisé. Si le tag était associé à une bobine, sa fiche reste accessible par QR.

**Effacement validé sur le Raspberry Pi avec le lecteur ACR1552.** La fenêtre de confirmation a été vérifiée avec un tag réel, puis l’utilisateur a confirmé le résultat de l’effacement.

## v0.27.0-rc.11 — 19 décembre 2026

La carte **Impression en cours** ouvre directement la rubrique **Imprimante**. Toute sa surface, y compris la barre d’avancement, est cliquable. Le raccourci fonctionne au toucher, à la souris et au clavier.

**Test validé sur l’écran tactile du Raspberry Pi** pendant une impression réelle.

## v0.27.0-rc.10 — 12 décembre 2026

### Inventaire et écran tactile

- Le poids restant, la jauge et les dates restent visibles à côté des actions ou au-dessus sur les petits écrans. Les commandes tactiles sont plus grandes et les cinq onglets tiennent sur une ligne sur téléphone.
- **Production**, **Stock**, **Terminées** et **Tout** affichent le nombre de résultats. La recherche ignore les accents et accepte plusieurs mots dans le désordre. Saisir `b42` seul retrouve **B0042**. Le bouton **Voir dans Tout** conserve la recherche quand les résultats sont dans une autre vue.
- Avant un retrait ou un archivage définitif, OPT Station rappelle le numéro et le nom de la bobine et demande confirmation.

### Suivi Prusa Connect

- Le compteur des bobines manquantes se lance dès l’ouverture de l’inventaire avec l’accès complet. Changer le tri ne relance pas la vérification. L’envoi des bobines nécessite toujours une confirmation.
- **Suivi Connect suspendu** signale une correction manuelle, y compris ancienne. Depuis la fiche, le bouton **Reprendre le compteur Connect** permet de lever ce blocage après confirmation avec l’accès complet. Cette opération conserve le poids actuel et laisse le tag RFID intact.

### Fiabilité

- Une réponse tardive ne remplace plus un tri récent ni les notes en cours de saisie sur une autre fiche. Après une coupure, la station retente les lectures sans répéter les écritures.
- OPT Station lit les compteurs d’inventaire et les numéros de révision en une seule requête SQLite.

## v0.27.0-rc.9 — 30 novembre 2026

OPT Station convertit le diamètre renvoyé en millimètres par Prusa Connect avant de vérifier les données envoyées. Une valeur équivalente, par exemple 1,75 mm pour 1 750 µm, permet à l’envoi groupé de passer à la bobine suivante. Si le diamètre diffère, OPT Station signale l’écart.

L’envoi groupé a été validé sur le Raspberry Pi avec les huit bobines **B0095 à B0102**. Le journal d’OPT Station confirme les huit créations et leurs relectures. Un nouveau contrôle de l’entrepôt a retrouvé une seule fiche par bobine, avec les identifiants et les données attendus.

## v0.27.0-rc.8 — 30 novembre 2026

Lors de la préparation d’une bobine avec un tag déjà utilisé, les deux avertissements et la case **Réutiliser ce tag et remplacer son contenu** s’affichent en bas du formulaire **Écriture**, juste au-dessus de **Relire le tag présenté** et **Vérifier les modifications**.

L’affichage a été vérifié sur le Raspberry Pi après relecture du tag RFID de la bobine **B0088**, avec les mêmes fichiers d’interface que ceux de cette préversion.

## v0.27.0-rc.7 — 30 novembre 2026

Une explication sous chacun des trois champs distingue les poids du filament seul et la tare. Ces aides sont disponibles dans les quatre langues de l’interface.

- **Poids net initial nominal**. Poids de la matière seule à neuf, indiqué par le fabricant.
- **Poids net initial réel**. Poids de la matière seule à neuf, calculé en déduisant la tare du poids total mesuré. Le champ peut rester vide si ce poids est inconnu.
- **Poids du contenant vide**. Poids de la bobine ou du contenant vide, appelé tare.

L’affichage des trois explications a été vérifié sur le Raspberry Pi dans **Écriture → Informations de la bobine** et **Inventaire → + Bobine emballée**, avec les fichiers d’interface de cette version.

## v0.27.0-rc.6 — 12 novembre 2026

- **Production par défaut** à l’ouverture de l’inventaire, avec les boutons dans l’ordre **Production → Stock → Terminées → Tout**.
- Présentation simplifiée : retrait de « VOTRE STOCK, AU MÊME ENDROIT » et bouton **Envoyer les bobines manquantes vers Prusa Connect** aligné avec les vues de l’inventaire, avec une couleur qui le met en évidence.
- Le bouton affiche le **nombre de bobines absentes**. Le détail distingue les fiches absentes, prêtes à envoyer et à vérifier. La vérification concerne toutes les bobines actives, même si la liste est filtrée.
- Lecture automatique de l’entrepôt avec l’accès complet, à l’ouverture et après actualisation de l’inventaire, puis au plus une fois par minute lorsque l’inventaire est visible. Une erreur de connexion affiche un état à vérifier. L’envoi conserve son aperçu et sa confirmation explicite.
- Messages disponibles en français, anglais, espagnol et allemand. [Guide inventaire](docs/35-filtres-et-photos.md) · [Guide Connect](docs/39-prusa-connect-et-entrepot.md).

**Synchronisation Prusa Connect vérifiée sur le Raspberry Pi le 12 novembre 2026 :** après une impression réelle, la reprise du suivi de **B0078**, suspendu par une ancienne correction manuelle, a permis au collecteur automatique de passer de **4 g à 73 g consommés**, soit **927 g restants**. Les lectures suivantes ont confirmé le compteur à jour. Le suivi de **31 autres bobines** a été réactivé explicitement sur la station ; une nouvelle collecte a confirmé **aucun blocage manuel restant** sur les bobines actives, avec conservation de leurs quantités concordantes, des identités, données matériau, notes et états. Ces reprises utilisent le mécanisme existant ; les corrections manuelles restent prioritaires jusqu’à reprise explicite. Aucune écriture RFID n’a été effectuée pour ces vérifications.

L’alignement des boutons, Production sélectionnée par défaut et le compteur Connect ont été contrôlés dans l’interface HTTPS du Pi. La variation automatique d’une bobine distincte, non chargée sur l’imprimante, reste une qualification séparée.

Vérifications : **1 118 tests Python réussis sur Mac**, dix exclusions liées à l’environnement, **11 suites d’interface JavaScript réussies** et contrôle de syntaxe des 23 scripts. L’archive complète et son SHA-256 accompagnent cette préversion.

## v0.27.0-rc.5 — 11 novembre 2026

- Dans **Paramètres → Matériel détecté**, **Activer le mode tactile du Pi** permet de retrouver le défilement au doigt. L’enregistrement conserve la sortie vidéo et la calibration de chaque écran raccordé.
- **Veille de l’écran** propose **Jamais**, puis **1, 2, 5, 10, 15, 30 ou 60 minutes** d’inactivité sur le Pi. Le Pi et les services d’OPT Station continuent de fonctionner lorsque l’écran est éteint.
- Le toucher réveille l’écran. Le bouton **Réveiller l’écran** permet aussi de demander son réveil depuis OPT Station avec l’accès local ou complet.
- Le délai est enregistré sur la station, repris au démarrage et inclus dans les sauvegardes de configuration. Le mode tactile reste dans les réglages du bureau du Pi. Les commandes sont disponibles en français, anglais, espagnol et allemand. [Guide écran et tactile](docs/10-ecran-tactile.md)
- L’installation de l’affichage comprend les composants `swayidle` et `wlopm` nécessaires à la veille. Les nouveaux scripts sont versionnés pour leur actualisation après une mise à jour.

**Essais validés sur le Raspberry Pi le 11 novembre 2026 :** activation et désactivation du mode tactile depuis Paramètres, défilement de l’inventaire au doigt, extinction réelle de l’écran par le minuteur et réveil depuis OPT Station. **Le réveil au toucher a également été confirmé par un essai utilisateur.** Le délai final est enregistré sur **5 minutes**. Les fichiers installés et servis en HTTPS ont été vérifiés ; l’inventaire, les réglages existants et le contrôleur Matter ont été conservés.

Vérifications : **1 118 tests réussis sur Mac**, avec dix exclusions liées à l’environnement, et contrôle de syntaxe JavaScript. L’archive complète et son SHA-256 accompagnent cette préversion.

## v0.27.0-rc.4 — 11 novembre 2026

- **Aperçu QR en couleur.** L’image affichée conserve les couleurs du capteur ; la conversion en niveaux de gris sert uniquement au décodage du QR.
- Dans **Paramètres → Matériel détecté → Caméra de lecture QR**, le bouton **Afficher l’image et régler** ouvre un aperçu dédié. Les réglages proposés dépendent du capteur : luminosité, contraste, saturation, netteté, correction d’exposition et mise au point automatique.
- **Appliquer les réglages** les enregistre sur la station pour les prochains scans et photos. **Réinitialiser l’image** rétablit les valeurs par défaut. Les réglages font partie des sauvegardes de configuration.
- La capture d’aperçu se termine après deux minutes et peut être relancée. Fermer la fenêtre libère la caméra. Interface disponible dans les quatre langues. [Guide caméra](docs/11-camera-qr.md)

**Essais validés sur le Raspberry Pi avec la caméra IMX708 le 11 novembre 2026 :** aperçu couleur dans Paramètres et pendant un scan QR, effet réel du réglage de saturation, enregistrement depuis l’interface, réinitialisation rétablissant la couleur, autofocus continu activé et libération de la caméra à la fermeture. La version installée et les fichiers servis en HTTPS ont été contrôlés ; l’inventaire et les réglages existants ont été conservés.

Vérifications : **1 081 tests réussis sur Mac**, avec dix exclusions liées à l’environnement, et contrôle de syntaxe JavaScript. L’archive complète et son SHA-256 accompagnent cette préversion.

## v0.27.0-rc.3 — 7 novembre 2026

- La commande GitHub installe par défaut le contrôleur Matter, Node.js et BlueZ sur Raspberry Pi OS 64 bits Trixie. Elle démarre le contrôleur, vérifie sa réponse sur la socket locale et configure le Bluetooth si un adaptateur est détecté. [Guide d’installation](docs/33-installation-une-commande.md)
- Une réinstallation réutilise le service Matter déjà configuré et conserve les appairages. L’option `--no-matter` permet de passer cette étape.
- L’appairage et l’arrêt protégé de la prise **Imprimante** ont été validés sur le Pi en v0.27.0-rc.2. [Guide Matter](docs/41-appareils-matter.md)

## v0.27.0-rc.2 — 7 novembre 2026

- Associer des prises, relais et éclairages depuis **Paramètres → Appareils Matter**. Le contrôleur Matter est installé séparément sur le Raspberry Pi et fonctionne de façon autonome. [Guide de mise en service](docs/41-appareils-matter.md)
- Commander les appareils sélectionnés dans **Imprimante → Appareils Matter**. Le Pi relit l’état de l’appareil après chaque commande.
- Éteindre la prise **Imprimante** après confirmation. Le Pi relit PrusaLink juste avant la coupure et exige une imprimante au repos, sans travail ni transfert, avec la chauffe coupée et la buse et le plateau sous 40 °C. Une lecture indisponible bloque l’arrêt.

**L’association d’une prise Matter et l’arrêt protégé de la prise Imprimante ont été validés sur Raspberry Pi avec une prise réelle.** Les essais en simulation ont couvert le blocage pendant une impression, une chauffe ou une perte de connexion à PrusaLink.

## v0.26.7 — 5 novembre 2026

- Le bouton **Dernière bobine**, à côté des filtres de l’inventaire, descend directement à la dernière bobine affichée selon le tri et les filtres actifs. Il se désactive quand la liste est vide.

## v0.26.6 — 4 novembre 2026

- **Envoi groupé vers Prusa Connect** : l’inventaire propose toutes les bobines actives absentes de l’entrepôt, après vérification de leurs identités. L’envoi reste explicite et chaque bobine est contrôlée à nouveau avant création. Les fiches déjà présentes sont conservées, y compris si elles sont ajoutées entre l’aperçu et l’envoi.
- Le bilan distingue les bobines envoyées, déjà présentes et restant à traiter, avec leurs numéros. Les fiches incomplètes donnent accès au formulaire de correction. Une interruption arrête les envois suivants et impose une nouvelle vérification ; les protections contre une création en double restent actives. Aucun tag RFID n’est écrit.
- **Avancement sous le nom de l’application** : barre et pourcentage PrusaLink visibles dans tous les onglets avec l’accès complet. Pause, intervention et perte de connexion sont signalées. Le dernier avancement connu est distingué d’une mesure récente ; l’indicateur disparaît après la fin ou l’arrêt du travail.
- Interface et messages disponibles en français, anglais, espagnol et allemand. [Guide Connect](docs/39-prusa-connect-et-entrepot.md) · [Suivi de l’imprimante](docs/17-suivi-imprimante-et-cameras.md).

Vérifications : **1 047 tests réussis sur Mac**, dix exclusions liées à l’environnement, et les tests d’interface JavaScript. Les essais de démonstration couvrent les doublons, les envois concurrents, la reprise après interruption, la conservation des fiches, le parcours de correction et les états de l’indicateur. Le nouvel envoi groupé avec le cloud réel reste une validation distincte du déploiement. Aucune dépendance ni migration de données n’est ajoutée.

## v0.26.5 — 4 novembre 2026

- L’onglet **Imprimante** indique si la bobine chargée devrait suffire. Il affiche le filament nécessaire pour la pièce entière, le besoin restant selon Prusa Connect et la quantité estimée sur la bobine en fin d’impression. Si la bobine risque de se vider, le déficit est indiqué en grammes.
- La prévision compare le besoin restant au filament disponible sur la bobine reconnue par NFC. Elle s’applique pendant une impression ou une pause lorsque PrusaLink et Prusa Connect identifient le même travail. En cas de données manquantes, anciennes ou ambiguës, la station suspend la comparaison. [Guide Prusa Connect](docs/39-prusa-connect-et-entrepot.md)

## v0.26.4 — 3 novembre 2026

- L’inventaire affiche le filament restant en grammes et en pourcentage. La jauge utilise le poids net initial réel en priorité, puis le poids nominal avec la mention « estimé ». Elle signale un niveau bas à 25 % ou moins, critique à 10 % ou moins, et une quantité inconnue par des hachures.
- L’onglet **Imprimante** affiche sous le message PrusaLink la bobine dont l’UUID NFC correspond à une fiche d’inventaire. La carte réunit le numéro, la marque, la matière, la couleur, le diamètre, les poids, la consommation et la jauge. **Voir la fiche** ouvre le détail. Un avertissement daté signale une perte de connexion à Prusa Connect.

Les essais sur station de démonstration ont couvert les niveaux plein, partiel, vide et inconnu, le recalcul après ajustement, le changement de bobine chargée, plusieurs outils et la perte de connexion. Le contrôle a aussi vérifié que les fiches d’entrepôt seules et les identités inconnues ou ambiguës ne sélectionnent aucune bobine. Les deux thèmes ont été contrôlés dans le navigateur.

## v0.26.3 — 3 novembre 2026

- Envoi vers Prusa Connect : les champs **Marque** et **Type de matériau** sont disponibles directement dans le formulaire de correction, avec les poids et la consommation. Une information manquante peut être complétée sans quitter la fenêtre.
- L’enregistrement conserve l’identité de la bobine et les quantités déjà renseignées, actualise la fiche locale puis relance l’aperçu. Aucune valeur inconnue n’est supposée et aucun tag RFID n’est écrit. L’envoi vers l’entrepôt reste une confirmation distincte.
- Formulaire disponible dans les quatre langues. Régressions vérifiées sur fiches QR et RFID : contrôle des versions, conservation des données, refus des valeurs invalides, accès complet et absence de doublon dans un entrepôt simulé.

Vérifications : **998 tests réussis sur Mac**, avec dix exclusions liées à l’environnement, et les huit moteurs JavaScript. Le parcours dans Chrome reproduit une bobine de 1 000 g nominaux avec 850 g consommés et une marque manquante : après correction dans la fenêtre, les 150 g restants sont conservés et le bouton d’envoi devient disponible. Ce contrôle utilise une station et un entrepôt isolés, sans envoi cloud ni écriture RFID réels.

L’archive complète `opt-station-v0.26.3.tar.gz` et son SHA-256 accompagnent cette préversion. Le schéma SQLite reste à **6** et aucune dépendance n’est ajoutée. Après publication, l’installation depuis le bouton d’OPT Station est vérifiée sur le Pi : version 0.26.3, fichiers servis identiques à la release, nouveaux champs présents dans le formulaire HTTPS, certificat conservé et services HTTPS et kiosque actifs. Chrome affiche la nouvelle version sans bandeau de progression résiduel. Le contrôle de déploiement ne lance ni écriture RFID ni envoi de bobine vers Connect.

## v0.26.2 — 2 novembre 2026

- Correction du bandeau de progression restant à 100 % après une mise à jour réussie : il disparaît après réception du résultat final et ne revient plus après rechargement, actualisation du statut ou changement de langue.
- Le dernier résultat reste consultable dans Paramètres. Les opérations en cours, les échecs et les demandes de reprise restent affichés ; la reconnexion et le rechargement automatique après installation sont conservés.
- Régression reproduite puis vérifiée dans le moteur d’interface, avec contrôle d’un nouveau chargement de page, des statuts répétés et des alertes d’erreur. Les correctifs de sécurité de v0.26.1 sont conservés.

Vérifications : **986 tests réussis sur Mac**, avec dix exclusions liées à l’environnement, et les sept moteurs JavaScript. Les tests dédiés vérifient également la conservation de la reconnexion, l’absence de rechargement en boucle et la visibilité des alertes d’échec et de reprise.

Après publication, installation réelle de v0.26.2 depuis le bouton d’OPT Station vérifiée sur Raspberry Pi : progression, reconnexion automatique, services HTTPS et kiosque actifs, certificat conservé et script servi identique à celui de la release. Le bandeau a disparu après reconnexion et reste absent après rechargement complet dans Chrome. Les compteurs d’inventaire affichés sont conservés.

L’archive complète `opt-station-v0.26.2.tar.gz` et son SHA-256 accompagnent cette préversion. Le schéma SQLite reste à **6**, aucune dépendance n’est ajoutée et les données de la station ne sont pas modifiées par ce correctif d’affichage.

## v0.26.1 — 2 novembre 2026

- Correction de la frontière entre le compte de station et les opérations système de l’installateur : capture, écriture, validation des unités et restauration des fichiers utilisateur utilisent les seuls droits de ce compte. Les sous-processus d’archivage abandonnent également les droits administrateur.
- Transactions partagées entre l’installation, HTTPS et l’activation du service de mise à jour. Les copies de restauration système sont conservées sous `/var/lib/opt-station-install-backups`, avec contrôle des dossiers parents et protection contre la substitution de liens. Les anciennes sauvegardes sous le dossier utilisateur restent conservées et ne sont pas reprises automatiquement.
- Application de la limite de taille aux octets réellement reçus pour toutes les requêtes JSON de modification, avant leur analyse. La correction couvre les requêtes sans taille annoncée, les chemins MCP et le passage par HTTPS, en conservant les budgets des photos, imports, analyses IA et restaurations.

Vérifications : **986 tests réussis sur Mac**, avec dix exclusions liées à l’environnement, **988 sur Raspberry Pi**, avec huit exclusions nécessitant les droits administrateur, puis **8 tests administrateur réussis séparément sur le Pi**, ainsi que les sept moteurs JavaScript. Les essais de droits réels utilisent uniquement des fichiers temporaires et vérifient les cibles protégées, les propriétaires et la restauration légitime. Une revue indépendante n’a trouvé aucun contournement restant. Le schéma SQLite reste à **6** et aucune dépendance n’est ajoutée.

L’archive complète `opt-station-v0.26.1.tar.gz` et son SHA-256 accompagnent cette préversion. L’inventaire, les accès privés, les certificats et les tags physiques ne sont pas modifiés par les essais de qualification. L’installation de cette version depuis l’application sera vérifiée après publication. Voir les guides [d’installation](docs/33-installation-une-commande.md) et [de mise à jour](docs/40-mise-a-jour-depuis-application.md).

## v0.26.0 — 2 novembre 2026

- Bouton **Mettre à jour** dans le bandeau, les notes de version et Paramètres : lancement explicite en un clic, progression persistante et reconnexion automatique de la page après activation.
- Service système indépendant de l’application, inclus dans l’installation en une commande. Une station existante doit l’activer une seule fois ; les mises à jour suivantes ne demandent ni terminal ni mot de passe administrateur.
- Téléchargement depuis le dépôt public officiel, vérification de l’empreinte GitHub et du fichier SHA-256, archive contrôlée et refus d’une version antérieure ou déjà installée. Les scripts exécutés avec les droits système restent dans des dossiers appartenant au système.
- Réutilisation de l’installateur transactionnel : préparation avant arrêt, sauvegarde de la station, conservation des données et certificats, vérification des services et restauration sur erreur. Une interruption ou une restauration non confirmée impose une reprise manuelle, sans seconde installation automatique.
- Accès local ou complet requis. Les opérations NFC, caméra, impression d’étiquette, sauvegarde et alimentation sont coordonnées avec l’installation ; aucun outil MCP d’installation n’est ajouté. Interface dans les quatre langues.

Le service système est installé et reconnu par l’interface sur Raspberry Pi, avec conservation de l’inventaire, des accès privés et de l’autorité HTTPS. Le lancement, la progression et la reconnexion ont été contrôlés dans le navigateur sur des données isolées. Le premier essai réel d’installation depuis une release GitHub reste à effectuer ; l’installation complète sur carte SD vierge reste également à qualifier. Voir le [guide de mise à jour depuis l’application](docs/40-mise-a-jour-depuis-application.md).

Vérifications : **974 tests réussis sur Mac**, avec deux exclusions liées à l’environnement, **976 sur Raspberry Pi**, ainsi que les sept moteurs JavaScript. Les nouveaux fichiers de service ont été validés par systemd sur le Pi. Le schéma SQLite reste à **6** et aucune dépendance n’est ajoutée. L’archive complète `opt-station-v0.26.0.tar.gz` et son SHA-256 accompagnent cette préversion.

## v0.25.1 — 1er novembre 2026

- Icône de présence dans l’entrepôt Prusa Connect à côté du numéro de bobine, avec date de vérification et état à revérifier en cas de lecture indisponible ou ancienne. Visible aussi en accès Inventaire, dans les quatre langues et les deux thèmes.
- Le repère utilise les lectures déjà effectuées par le collecteur, sans nouvelle requête cloud par ligne ni modification des fiches. Il indique la présence de la bobine, sans certifier une synchronisation continue de toutes ses données.

Affichage vérifié sur Raspberry Pi en HTTPS, sur les bobines de l’inventaire présentes dans l’entrepôt. Les thèmes clair et sombre sont contrôlés dans le navigateur ; les essais couvrent aussi les coupures, les observations anciennes, les suppressions, les doublons, le changement d’organisation et l’accès Inventaire sans accès complet.

Vérifications : **952 tests réussis sur Mac**, avec deux exclusions liées à l’environnement, **954 sur Raspberry Pi**, ainsi que les sept moteurs JavaScript. Le schéma SQLite reste à **6** et aucune dépendance n’est ajoutée. L’archive complète `opt-station-v0.25.1.tar.gz` et son SHA-256 accompagnent cette préversion.

## v0.25.0 — 1er novembre 2026

- Prusa Connect : collecteur optionnel sur le Pi pour les compteurs absolus des bobines FFF chargées, avec rapprochement exact par UUID d’instance et contrôle du poids initial.
- Consultation de l’entrepôt Connect et récupération optionnelle des quantités des bobines déjà connues, sans création de doublons ni écriture dans le cloud.
- Paramètres dédiés, accès utilisateur privé et renouvellement facultatif d’une session dédiée, options désactivées par défaut et intégrées aux sauvegardes. Une restauration désactive Connect jusqu’à vérification.
- Corrections manuelles prioritaires avec suspension du compteur concerné et reprise explicite ; compteur ancien, archive, identité ambiguë, erreur ou écriture RFID en attente conservés sans modification automatique.
- Provenance Connect visible par MCP, contrôle des versions et relecture NFC conservés, sans ajouter d’outil de commande cloud ni d’écriture matérielle.
- Compteurs chargés transmis en grammes entiers : conservation de la précision RFID locale lorsqu’un écart inférieur à un gramme vient de cet arrondi, sans baisse du compteur.
- Envoi explicite d’une bobine active vers l’entrepôt Connect depuis sa fiche : aperçu, numéro visible, identité NFC conservée, données compatibles et notes, contrôle des doublons et relecture. Un journal persistant permet la reprise après une réponse perdue sans seconde création aveugle ; les fiches déjà présentes ne sont pas écrasées.
- Enregistrement de la référence matériau dans le catalogue Connect et contrôle de l’affichage dans l’entrepôt ; réparation des fiches précédemment invisibles sans recréer les bobines. Les poids et la consommation peuvent être corrigés dans la fenêtre d’envoi, avec conservation des données connues et sans écriture RFID.

Le contrat est celui du client web Connect actuel ; la connexion et les réponses réelles doivent être qualifiées sur chaque installation. Voir le [guide Connect et entrepôt](docs/39-prusa-connect-et-entrepot.md).

Connexion réelle et renouvellement automatique vérifiés sur Pi, puis actualisations successives de l’inventaire pendant une impression et concordance à sa fin. Les lectures répétées sont idempotentes et la précision RFID existante est conservée face aux compteurs cloud arrondis. L’envoi d’un lot de bobines actives et la réparation de fiches invisibles sont vérifiés par relecture et dans l’interface de l’entrepôt Connect : une fiche par UUID, conservation des fiches déjà présentes, des quantités et des notes, sans écriture RFID. Les valeurs manquantes ne sont complétées qu’après confirmation explicite.

La synchronisation continue des fiches dans les deux sens reste une évolution distincte ; l’envoi vers Connect est individuel et explicite. Les lectures automatiques peuvent actualiser les quantités des bobines déjà connues.

Vérifications : **948 tests réussis sur Mac**, avec deux exclusions liées à l’environnement, **950 sur Raspberry Pi**, ainsi que les sept moteurs JavaScript. Le schéma SQLite reste à **6** et aucune dépendance n’est ajoutée. L’archive complète `opt-station-v0.25.0.tar.gz` et son SHA-256 accompagnent cette préversion.

## v0.24.1 — 1er novembre 2026

- Avertissement avant écriture si une bobine FFF ne contient pas de masse initiale ou de longueur initiale positive, données utilisées par le suivi de consommation Prusa.
- Encodage des nombres RFID écrits sous forme d’entiers exacts ou de décimaux en simple précision, au lieu de laisser apparaître des doubles non pris en charge par le lecteur Prusa publié. Une mise à jour partielle conserve les autres champs et les données inconnues; les anciens tags ne sont pas réécrits automatiquement.
- Aucune valeur inconnue n’est remplie automatiquement. Les longueurs mesurées et les estimations nominales restent distinctes; voir le [guide de suivi Prusa](docs/38-suivi-consommation-prusa.md).
- Le schéma et les consignes MCP précisent les masses et longueurs requises, les unités, l’estimation nominale autorisée et la préservation des consommations connues. Le catalogue reste limité à treize outils, sans écriture RFID matérielle.
- Notifications Chrome : réception lors d’une demande d’intervention réelle confirmée par un essai utilisateur, en complément de la fin d’impression déjà validée.

Le chargement sans alerte et l’affichage de la consommation existante sont confirmés par un essai utilisateur sur CORE One, firmware 8.0.0+17068, après réécriture vérifiée du tag. L’augmentation de la consommation après une impression réelle et la mise à jour de l’inventaire ont ensuite été vérifiées par relecture NFC sur le Pi. La station n’a pas réécrit le tag pendant ce contrôle.

Vérifications : **896 tests réussis sur Mac**, avec un test réservé à Linux ignoré, et **897 sur Raspberry Pi**, ainsi que les sept moteurs JavaScript. Le schéma SQLite reste à **6** et aucune dépendance n’est ajoutée. L’archive complète et son SHA-256 accompagnent cette préversion.

## v0.24.0 — 1er novembre 2026

- Création ou recréation d’un RFID depuis l’inventaire sur un tag déjà utilisé, avec choix explicite de réutilisation, aperçu Avant/Après et confirmation du remplacement.
- Sauvegarde avant l’écriture, conservation des protections et de la mémoire réservée, relecture complète avant transfert de l’association RFID.
- Ancienne fiche conservée sans association RFID, avec ses notes, son état, son numéro, son historique et sa consommation; reprise journalisée après interruption sans seconde écriture.

La réutilisation physique d’un ancien tag depuis une fiche d’inventaire est confirmée par un essai utilisateur sur Raspberry Pi. Le journal de la station confirme une opération de réutilisation terminée après écriture et relecture.

Vérifications : **869 tests réussis sur Mac**, avec un test réservé à Linux ignoré, et **870 sur Raspberry Pi**, ainsi que les sept moteurs JavaScript. Les essais couvrent le consentement explicite, les bobines actives ou archivées, les deux versions d’inventaire, les écritures concurrentes, les protections, la mémoire réservée, la sauvegarde préalable et la reprise après interruption sans nouvelle écriture. Le parcours complet et l’annulation de l’accord lors d’une relecture sont vérifiés dans le navigateur sur des données isolées; les contrôles de publication ne réécrivent aucun tag réel.

L’archive complète `opt-station-v0.24.0.tar.gz` et son SHA-256 accompagnent cette préversion. Le schéma SQLite reste à **6** et aucune nouvelle dépendance n’est ajoutée. Voir le [guide RFID](docs/29-creation-et-recreation-rfid-inventaire.md).

## v0.23.0 — 1er novembre 2026

- Ajustement du filament restant depuis les fiches de bobines en stock ou en service, avec aperçu de la consommation recalculée et référence réelle ou nominale explicite.
- Correction optionnelle du poids net initial réel connu, contrôle des valeurs et conflits de version, conservation des saisies et notes, sans écriture RFID implicite ni archivage automatique à zéro.
- QR actualisés lors de leur génération et corrections RFID locales conservées à la relecture, incluses dans les sauvegardes. Interface dans les quatre langues. Voir le [guide du restant](docs/37-ajuster-filament-restant.md).

Vérifications : **831 tests réussis sur Mac**, avec un test réservé à Linux ignoré, et **832 sur Raspberry Pi**, ainsi que les sept moteurs JavaScript. Les essais sur données isolées couvrent les bobines QR/RFID en stock ou en service, les références réelles/nominales/inconnues, les quantités fractionnaires ou nulles, les valeurs invalides, les accès réseau, les conflits, les relectures RFID et la sauvegarde/restauration. La saisie, le recalcul, la conservation des notes et le changement de langue sont vérifiés dans le navigateur; le formulaire est contrôlé sur la station en HTTPS sans modifier son inventaire ni écrire de tag.

L’archive complète `opt-station-v0.23.0.tar.gz` et son SHA-256 accompagnent cette préversion. Le schéma SQLite reste à **6** et aucune nouvelle dépendance n’est ajoutée.

## v0.22.0 — 1er novembre 2026

- Issue #4 : espagnol et allemand ajoutés aux langues de l’interface et de l’aide HTTPS, avec les mêmes messages traduits qu’en anglais.
- Changement de langue immédiat, mémorisé par navigateur et synchronisé entre ses onglets, sans perte des saisies. Formats `es-ES` et `de-DE`, pluriels allemands et langue des propositions IA pris en charge.
- Les données de bobines, notes, identifiants, QR et RFID restent inchangés. Aucune nouvelle dépendance ni migration de base.

Vérifications : **797 tests réussis sur Mac**, avec un test réservé à Linux ignoré, et **798 sur Raspberry Pi**, ainsi que les sept moteurs JavaScript. Les deux nouvelles langues couvrent chacune les 1 621 messages existants. Les quatre choix, le rechargement, les pluriels allemands et la conservation des saisies ont été contrôlés dans le navigateur, y compris sur la station en HTTPS.

L’archive complète `opt-station-v0.22.0.tar.gz` et son SHA-256 accompagnent cette préversion. Le schéma SQLite reste à **6** et aucune nouvelle dépendance n’est ajoutée.

## v0.21.0 — 31 octobre 2026

- Menu réorganisé : Inventaire, Imprimante, Lecture, Écriture, Paramètres; navigation clavier conservée.
- L’inventaire s’ouvre par défaut au chargement et après actualisation de la page.
- Assistant IA : choix explicite entre clé API et connexion ChatGPT, comptes séparés, catalogue de modèles, retour local ou manuel depuis un autre ordinateur, renouvellement et déconnexion.
- Conservation de la clé API et absence de basculement automatique de facturation. Les connexions ChatGPT restent propres à la station et hors des fichiers de sauvegarde portables.
- Reprise d’une connexion ChatGPT en cours après rechargement et maintien du retour pendant les interruptions réseau temporaires.
- Procédure ChatGPT numérotée dans l’interface française/anglaise et la documentation : retour automatique sur le Pi, copie de l’adresse complète sur Mac/PC, distinction avec le courriel OpenAI et vérification du modèle enregistré.

Connexion réelle, autorisation d’utiliser le forfait, récupération du catalogue de modèles et enregistrement du choix vérifiés sur Raspberry Pi. Le menu et l’ouverture par défaut sur Inventaire sont validés. L’analyse d’une étiquette avec l’accès ChatGPT reste à qualifier. Voir le [guide ChatGPT](docs/36-connexion-chatgpt.md).

Vérifications : **789 tests réussis sur Mac**, avec un test réservé à Linux ignoré, et **790 sur Raspberry Pi**, ainsi que les sept moteurs JavaScript. Les tests ChatGPT utilisent des identités signées et réponses contrôlées pour vérifier le retour, la reprise après rechargement, les permissions, le renouvellement, la déconnexion et l’absence de basculement vers les crédits API. Aucune écriture RFID n’est réalisée pour qualifier cette version.

L’archive complète `opt-station-v0.21.0.tar.gz` et son SHA-256 accompagnent cette préversion. Le schéma SQLite reste à **6** et aucune nouvelle dépendance n’est ajoutée. Les sauvegardes portables conservent les réglages et la clé API; les connexions ChatGPT restent propres à leur station et nécessitent une nouvelle autorisation sur une autre installation.

## v0.20.0 — 31 octobre 2026

- Inventaire : vues Tout, Stock, Production et Terminées; choix multiples de marques et matières présents dans les fiches, combinables avec la recherche.
- Photos sur les bobines et les modèles/favoris, import depuis le navigateur ou capture par la caméra du Pi, aperçu avant ajout, vignettes et suppression confirmée.
- Photos incluses dans les sauvegardes d’inventaire; restauration des anciens schémas conservée. Schéma SQLite 6 et limites de sauvegarde 128 Mo / 256 Mo décompressés.

Vérifications : **766 tests réussis sur Mac**, avec un test réservé à Linux ignoré, et **767 sur Raspberry Pi**, ainsi que les six moteurs JavaScript. Les essais couvrent les filtres combinés, l’ajout explicite des photos, les limites de taille et de nombre, les droits réseau, la conservation des fiches, les conflits et la sauvegarde/restauration. L’import depuis le navigateur et l’affichage français/anglais ont été contrôlés sur des données isolées; la capture par la caméra réelle du Pi est vérifiée sans ajout au stock ni écriture RFID.

L’archive complète `opt-station-v0.20.0.tar.gz` et son SHA-256 accompagnent cette préversion. La migration vers le schéma SQLite **6** conserve les fiches existantes. Les photos sont incluses dans les sauvegardes Inventaire et Complète; les anciens schémas 4/5 restent restaurables. Les fichiers JSON d’import/export de modèles n’incluent pas les photos. Avant un retour à une version antérieure, restaurer ensemble les sources et les données sauvegardées avant migration. Voir le [guide des filtres et photos](docs/35-filtres-et-photos.md).

## v0.19.0 — 31 octobre 2026

- MCP : modification partielle des fiches de bobines, y compris poids et consommation connus, notes et utilisation Stock/Service, avec contrôle des versions et sans écriture RFID.
- Corrections RFID locales conservées lors des relectures et signalées dans l’inventaire; possibilité explicite de reprendre les dernières données observées du tag.
- Modification des modèles et favoris maintenue; catalogue de treize outils, dont six lectures et sept écritures.

Le fonctionnement de l’édition des fiches par MCP est validé par un essai utilisateur. **Vérifications : 751 tests réussis sur Mac**, avec un test réservé à Linux ignoré, et **752 sur Raspberry Pi**. Les corrections et les révisions, les lectures RFID, la sauvegarde/restauration, les conflits et l’affichage français/anglais sont vérifiés sur des données de test; les appels de contrôle sur le stock réel ne changent aucune valeur.

L’archive complète `opt-station-v0.19.0.tar.gz` et son SHA-256 accompagnent cette préversion. Le schéma SQLite reste à **5**. Reconnecter les clients MCP pour découvrir `update_spool`. Les corrections locales ne réécrivent pas le RFID et restent signalées tant qu’elles ne sont pas réconciliées. Pour revenir à une version antérieure, restaurer ensemble les sources et les données sauvegardées avant la mise à jour.

## v0.18.0 — 31 octobre 2026

- Assistant IA : photo couleur avec le Pi ou fichier image, recherche Web facultative, propositions avec preuves et sources avant remplissage d’une nouvelle fiche.
- Configuration de la clé et du modèle OpenAI, clé masquée et incluse dans les sauvegardes de configuration.
- Conservation des inconnues et exclusion des mesures individuelles : tare, poids réel et consommation ne sont pas déduits.
- Sommaire de Configuration : accès direct aux douze rubriques, navigation fixe sur grand écran et menu repliable sur les petits écrans, sans perte des saisies.
- Validation du déclenchement des notifications lors d’une fin d’impression réelle; l’intervention réelle reste à qualifier.
- Suivi des demandes publiques dans les issues GitHub, à consulter avec la feuille de route lors de chaque bilan.

L’assistant est désactivé à la première installation; la clé API se renseigne dans Configuration. Le schéma d’inventaire reste à **5**. L’archive complète `opt-station-v0.18.0.tar.gz` et son SHA-256 accompagnent cette préversion. L’identification depuis une vraie étiquette sous la caméra et l’installation sur carte SD vierge restent à qualifier.

**Vérifications : 719 tests réussis sur Mac**, avec un test réservé à Linux ignoré, et **720 sur Raspberry Pi**; moteurs d’interface IA, langues, notifications et nouveautés vérifiés. Les propositions IA sont testées avec des réponses contrôlées et un essai API sur une étiquette de test. Le sommaire a été vérifié en français/anglais, clair/sombre et aux largeurs 390, 1280 et 1920 pixels.

## v0.17.1 — 31 octobre 2026

- Mot de passe facultatif pour les sauvegardes manuelles et planifiées, avec un choix explicite dans Configuration.
- Téléchargement manuel sans mot de passe par défaut; format compressé avec contrôle d’intégrité et restauration sans saisie de mot de passe.
- Compatibilité des sauvegardes protégées existantes et maintien du choix de protection des anciennes planifications.
- Notes de la dernière version GitHub accessibles dans une fenêtre depuis le bandeau, l’indicateur latéral ou Configuration, y compris en accès Inventaire. Le dernier contenu connu reste disponible en cas de panne réseau.
- Section Nouveautés sur la page principale du projet, avec un résumé des versions et les liens vers leurs publications.

L’archive complète `opt-station-v0.17.1.tar.gz` et son SHA-256 accompagnent cette préversion. Les stations existantes conservent leur inventaire, leurs réglages et leur autorité HTTPS. L’installation complète sur une carte SD vierge reste à qualifier.


## v0.17.0 — 31 octobre 2026

- Installation en une commande sur Raspberry Pi OS 64 bits Trixie : téléchargement public et SHA-256, dépendances, environnement Python, services, HTTPS et plein écran avec ouverture automatique du bureau.
- Options sans écran/sans caméra, choix de release et vérification du téléchargement sans appliquer l’installation.
- Réinstallation conservant données et certificats; sauvegarde cohérente avant activation et tentative de retour arrière en cas d’échec. Les écritures et sauvegardes planifiées attendent la fin de l’installation.
- Contrôle natif du fichier de démarrage avant arrêt de l’application et permissions explicites des dossiers de configuration, indépendantes des permissions restrictives de l’installation.
- Procédure d’installation et distinction entre essais automatisés et qualification d’une station neuve.

**Qualification : 677 tests réussis sur Pi, 676 sur Mac**, avec un test propre à Linux ignoré sur Mac. La réinstallation réelle et le retour arrière sur une station existante sont validés; données, paramètres et certificat sont conservés. HTTPS, le kiosque et l’accès réseau répondent après réinstallation.

L’archive complète `opt-station-v0.17.0.tar.gz` et son SHA-256 accompagnent cette préversion. L’installation complète sur une carte SD vierge reste à qualifier.

## v0.16.1 — 31 octobre 2026

Première distribution publique d’OPT Station.

- Lecture et écriture contrôlée OpenPrintTag NFC-V/SLIX2 avec sauvegarde avant écriture et relecture de vérification.
- Inventaire, états Stock/Service/Terminée, numéros de bobines, notes, favoris et modèles, import/export, QR complets et étiquettes USB.
- Interface française/anglaise, thèmes clair/sombre, configuration du matériel et niveaux de partage réseau persistants.
- PrusaLink en lecture seule, jusqu’à quatre caméras et notifications Chrome de fin d’impression ou d’intervention avec un onglet ouvert en arrière-plan.
- HTTPS local, guide d’approbation des certificats, démarrage en plein écran, arrêt et redémarrage du Pi.
- Douze outils MCP : six lectures d’inventaire et de schéma, six opérations sur la bibliothèque; aucun accès matériel via MCP.
- Sauvegardes chiffrées manuelles/planifiées et détection des nouvelles versions GitHub. Le dépôt public est consultable sans jeton.

**Validation : 628 tests sur Mac et Pi**, plus les moteurs de langue et de notifications. Les profils et limites physiques sont détaillés dans le [guide de vérification](docs/08-verification-prototype.md).

**Mise à jour d’une station existante :** sauvegarder les données, installer les nouvelles sources et conserver le répertoire de données, les services et l’autorité HTTPS. Le schéma SQLite reste à **5**. Les exemples d’installation sont indépendants du compte et du réseau utilisés. Voir le [guide d’installation](docs/12-installation-station-reelle.md).

L’archive complète `opt-station-v0.16.1.tar.gz` et son empreinte SHA-256 accompagnent cette préversion. L’installateur complet en une commande, l’assistant IA et la synchronisation de consommation Prusa Connect ne sont pas encore disponibles; voir les [évolutions techniques](docs/14-feuille-de-route.md).
