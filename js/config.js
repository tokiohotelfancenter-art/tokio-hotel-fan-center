/* ==========================================================
   CONFIGURATION DU FAN CENTER
   C'est le seul fichier à modifier pour remplir le site.
   ========================================================== */
window.FAN_CENTER = {

  // Photo du groupe, affichée dans le cadre à droite de l'accueil (sous le titre).
  photoGroupe: "assets/fond-monsun.jpg",

  // Photo de fond plein écran derrière la fenêtre (facultatif).
  // Laisse "" pour garder le fond dégradé.
  photoFond: "",

  // Images de logo affichées au-dessus de « TOKIO HOTEL » sur l'accueil (facultatif).
  // Exemple : ["assets/logo-1.png", "assets/logo-2.png"]
  logos: [],

  // Messages du bandeau NEWS défilant.
  news: [
    "Bienvenue dans le Fan Center",
    "Prochain concert : [DATE] à [VILLE]",
    "Nouveau fond d'écran dispo dans la Galerie",
    "Signe le livre d'or"
  ],

  // Prochain concert. date au format "AAAA-MM-JJTHH:MM" (heure locale).
  // Laisse date: "" pour afficher les crochets [DATE].
  concert: {
    date: "",
    ville: "[VILLE]",
    salle: "[SALLE]"
  },

  // Source de la musique du Lecteur :
  //   "mp3"     → les fichiers du dossier assets/musique (ta version perso)
  //   "youtube" → les clips officiels YouTube dans un petit écran (version publique / stores :
  //               on n'a pas le droit de diffuser les MP3)
  musique: "mp3",

  // Playlist du lecteur. Mets tes MP3 dans assets/musique/ et l'identifiant du clip YouTube officiel.
  // Sans fichier, la piste est jouée en mode « démo » (visualiseur seul, sans son).
  pistes: [
    { titre: "DURCH DEN MONSUN", fichier: "assets/musique/durch-den-monsun.mp3", youtube: "S_Sy5-sOodA" },
    { titre: "SCHREI", fichier: "assets/musique/schrei.mp3", youtube: "suRNNOeDIEA" },
    { titre: "SPRING NICHT", fichier: "assets/musique/spring-nicht.mp3", youtube: "rdTyUamjssc" },
    { titre: "ÜBERS ENDE DER WELT", fichier: "assets/musique/ubers-ende-der-welt.mp3", youtube: "eJ2zsclf93Q" },
    { titre: "DER LETZTE TAG", fichier: "assets/musique/der-letzte-tag.mp3", youtube: "L-6u66Y6ofc" },
    { titre: "READY, SET, GO!", fichier: "assets/musique/ready-set-go.mp3", youtube: "0ODdhNH0n8U" },
    { titre: "MONSOON", fichier: "assets/musique/monsoon.mp3", youtube: "Le_IyYLrUtQ" },
    { titre: "DON'T JUMP", fichier: "assets/musique/dont-jump.mp3", youtube: "NTwYdiuQa34" },
    { titre: "DARKSIDE OF THE SUN", fichier: "assets/musique/darkside-of-the-sun.mp3", youtube: "ndEeA-cMxWw" },
    { titre: "1000 MEERE", fichier: "assets/musique/1000-meere.mp3", youtube: "TnUJ1vU0npI" },
    { titre: "HURRICANES AND SUNS", fichier: "assets/musique/hurricanes-and-suns.mp3", youtube: "yNBFkANEd5M" },
    { titre: "RETTE MICH", fichier: "assets/musique/rette-mich.mp3", youtube: "UISQF9uHEv0" },
    { titre: "AN DEINER SEITE (ICH BIN DA)", fichier: "assets/musique/an-deiner-seite.mp3", youtube: "bdKvsfGpe98" },
    { titre: "SCREAM", fichier: "assets/musique/scream.mp3", youtube: "waXx9k7_2_0" },
    { titre: "AUTOMATIC", fichier: "assets/musique/automatic.mp3", youtube: "WhIlqBqRtuw" },
    { titre: "WORLD BEHIND MY WALL", fichier: "assets/musique/world-behind-my-wall.mp3", youtube: "zlLkscjDWsA" },
    { titre: "RUN, RUN, RUN", fichier: "assets/musique/run-run-run.mp3", youtube: "PaLRK_sXOVQ" },
    { titre: "GIRL GOT A GUN", fichier: "assets/musique/girl-got-a-gun.mp3", youtube: "SnD-DIwXdyY" },
    { titre: "LOVE WHO LOVES YOU BACK", fichier: "assets/musique/love-who-loves-you-back.mp3", youtube: "viui1gcbe4Y" },
    { titre: "FEEL IT ALL", fichier: "assets/musique/feel-it-all.mp3", youtube: "Fx7H9lEbU-0" },
    { titre: "SOMETHING NEW", fichier: "assets/musique/something-new.mp3", youtube: "hBIj-rFpRBw" },
    { titre: "WHAT IF", fichier: "assets/musique/what-if.mp3", youtube: "oyIDAzXoliA" },
    { titre: "BOY DON'T CRY", fichier: "assets/musique/boy-dont-cry.mp3", youtube: "tYaRFeBc7h8" }
  ],

  // Photos de la galerie. Mets-les dans assets/galerie/.
  // Exemple : { image: "assets/galerie/concert-paris.jpg", legende: "Paris 2007" }
  // cadrage (facultatif) : partie de la photo à garder dans le cadre, ex. "center top" pour voir les têtes.
  // Les emplacements vides s'affichent en [PHOTO n] (voir cadresGalerie).
  galerie: [
    { image: "assets/galerie/photo-1.jpg", legende: "Schrei – so laut du kannst" },
    { image: "assets/galerie/photo-2.jpg", legende: "Disque d'or pour Schrei", cadrage: "center top" },
    { image: "assets/galerie/photo-3.jpg", legende: "Shooting Schrei", cadrage: "center 35%" },
    { image: "assets/galerie/photo-4.jpg", legende: "Shooting Schrei", cadrage: "center 12%" },
    { image: "assets/galerie/photo-5.jpg", legende: "Shooting Schrei", cadrage: "center 3%" },
    { image: "assets/galerie/photo-6.jpg", legende: "Shooting Schrei", cadrage: "center 2%" },
    // --- photos sous licence libre (Wikimedia Commons), de la plus ancienne à la plus récente ---
    // le nom du photographe et la licence s'affichent quand on agrandit la photo (obligatoire)
    { image: "assets/galerie/commons/th-01.jpg", legende: "Bill en 2006 — photo rare", credit: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Bill-Tokio_Hotel.jpg" },
    { image: "assets/galerie/commons/th-03.jpg", legende: "Bill en concert, 2006 — rare", credit: "CC BY 2.5", source: "https://commons.wikimedia.org/wiki/File:Bill_Kaulitz.png" },
    { image: "assets/galerie/commons/th-04.jpg", legende: "Tom en 2006 — rare", credit: "Pascal Parvex (released into GFDL: info) · CC BY 2.5", source: "https://commons.wikimedia.org/wiki/File:Tom_Kaulitz_(2006).jpg" },
    { image: "assets/galerie/commons/th-05.jpg", legende: "Gustav à la batterie, 2006 — rare", cadrage: "center 40%", credit: "CC BY 2.5", source: "https://commons.wikimedia.org/wiki/File:Gustav_Sch%C3%A4fer.jpg" },
    { image: "assets/galerie/commons/th-06.jpg", legende: "Tokio Hotel en concert, mai 2007", credit: "dieterpetereit · CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_live.jpg" },
    { image: "assets/galerie/commons/th-07.jpg", legende: "Concert à Cologne, juillet 2007", credit: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_acting_in_Koeln.jpg" },
    { image: "assets/galerie/commons/th-08.jpg", legende: "Bill, octobre 2007", cadrage: "center 30%", credit: "NTigger at English Wikipedia · Public domain", source: "https://commons.wikimedia.org/wiki/File:Bill_Kaulitz.JPG" },
    { image: "assets/galerie/commons/th-10.jpg", legende: "Concert à Barcelone, juin 2008", credit: "Joancreus · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_Barcelona.jpg" },
    { image: "assets/galerie/commons/th-11.jpg", legende: "Barcelone 2008 — 1000 Hotels Tour", credit: "Toni Villaró · CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_Barcelona_2008.jpg" },
    { image: "assets/galerie/commons/th-13.jpg", legende: "Bill, 1000 Hotels Tour — Barcelone 2008", cadrage: "center 2%", credit: "livepict.com · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_2008.06.27_002_(cropped).jpg" },
    { image: "assets/galerie/commons/th-15.jpg", legende: "Bill, 1000 Hotels Tour — Barcelone 2008", cadrage: "center 2%", credit: "livepict.com · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_2008.06.27_004_(cropped).jpg" },
    { image: "assets/galerie/commons/th-16.jpg", legende: "Bill, 1000 Hotels Tour — Barcelone 2008", cadrage: "center 2%", credit: "livepict.com · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_2008.06.27_005_(cropped).jpg" },
    { image: "assets/galerie/commons/th-17.jpg", legende: "Bill, 1000 Hotels Tour — Barcelone 2008", cadrage: "center 2%", credit: "livepict.com · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_2008.06.27_006_(cropped).jpg" },
    { image: "assets/galerie/commons/th-18.jpg", legende: "Bill, 1000 Hotels Tour — Barcelone 2008", cadrage: "center 2%", credit: "livepict.com · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_2008.06.27_007_(cropped).jpg" },
    { image: "assets/galerie/commons/th-21.jpg", legende: "Bill, 1000 Hotels Tour — Barcelone 2008", cadrage: "center 2%", credit: "livepict.com · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_2008.06.27_010.jpg" },
    { image: "assets/galerie/commons/th-22.jpg", legende: "Bill, 1000 Hotels Tour — Barcelone 2008", cadrage: "center 2%", credit: "livepict.com · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_2008.06.27_014_(cropped).jpg" },
    { image: "assets/galerie/commons/th-23.jpg", legende: "Tokio Hotel, 2009", credit: "kommkaulitz · CC0", source: "https://commons.wikimedia.org/wiki/File:Tokio_hotel.jpg" },
    { image: "assets/galerie/commons/th-24.jpg", legende: "Tom, 2009", cadrage: "center 2%", credit: "Original uploaded to www.arteyfotografia.com as Tokio Hotel  · CC BY 2.5", source: "https://commons.wikimedia.org/wiki/File:Tom_Kaulitz_von_Tokio_Hotel.jpg" },
    { image: "assets/galerie/commons/th-25.jpg", legende: "La statue de cire de Bill (Madame Tussauds), 2009", cadrage: "center 2%", credit: "Berto Garcia · CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Bill_Kaulitz_Wax.jpg" },
    { image: "assets/galerie/commons/th-26.jpg", legende: "Tom en concert, 2010", credit: "Taatikltzcyrus · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:TomKaulitzConcert.jpg" },
    { image: "assets/galerie/commons/th-27.jpg", legende: "Bill à Zurich, Welcome to Humanoid City Tour 2010", cadrage: "center 2%", credit: "Pascal Parvex · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Bill_Kaulitz_2010_Hallenstadion_Z%C3%BCrich.jpg" },
    { image: "assets/galerie/commons/th-28.jpg", legende: "Tom et Georg à Zurich, 2010", cadrage: "center 2%", credit: "Pascal Parvex · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tom_Kaulitz_Georg_Listing_2010_in_Zuerich.jpg" },
    { image: "assets/galerie/commons/th-30.jpg", legende: "Tokio Hotel, mai 2010", credit: "www.promiflash.de · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel.JPG" },
    { image: "assets/galerie/commons/th-33.jpg", legende: "Bill & Tom, 2010", credit: "Promiflash · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Bill_%26_Tom_Kaulitz.jpg" },
    { image: "assets/galerie/commons/th-34.jpg", legende: "Movistar Arena, Santiago du Chili, 2010", credit: "VioletLibido · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_in_Movistar_Arena_(2010-11-28).jpg" },
    { image: "assets/galerie/commons/th-35.jpg", legende: "Bill sur scène", cadrage: "center 2%", credit: "Pascal Parvex -  (Retrieved December 4, 2008) · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Bill_Kaulitz_stage.png" },
    { image: "assets/galerie/commons/th-36.jpg", legende: "Bill, Feel It All Tour 2015", credit: "Pascal Parvex · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bill_Kaulitz_performing_at_the_Volkshaus_in_Zurich,_Switzerland.jpg" },
    { image: "assets/galerie/commons/th-37.jpg", legende: "Georg, Feel It All Tour 2015", cadrage: "center 2%", credit: "Pascal Parvex · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Georg_Listing_performing_at_the_Volkshaus_in_Zurich,_Switzerland.jpg" },
    { image: "assets/galerie/commons/th-38.jpg", legende: "Gustav, Feel It All Tour 2015", credit: "Pascal Parvex · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Gustav_Sch%C3%A4fer_performing_at_the_Volkshaus_in_Zurich,_Switzerland_edited.jpg" },
    { image: "assets/galerie/commons/th-39.jpg", legende: "Bill, Dream Machine Tour 2017", credit: "Pascal Parvex · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:2017-03-27_Bill_Kaulitz_Blau_Wikipedia_Volkshaus_Z%C3%BCrich.jpg" },
    { image: "assets/galerie/commons/th-41.jpg", legende: "Tokio Hotel à Berlin, 2017", credit: "Qbabill · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_Berlin_2017.jpg" },
    { image: "assets/galerie/commons/th-42.jpg", legende: "CSD Berlin, 2023", credit: "Leonhard Lenz · CC0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_at_Christopher_Street_Day_Berlin_2023-07-22_01.jpg" },
    { image: "assets/galerie/commons/th-43.jpg", legende: "CSD Berlin, 2023", credit: "Leonhard Lenz · CC0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_at_Christopher_Street_Day_Berlin_2023-07-22_12.jpg" },
    { image: "assets/galerie/commons/th-44.jpg", legende: "CSD Berlin, 2023", credit: "Leonhard Lenz · CC0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_at_Christopher_Street_Day_Berlin_2023-07-22_30.jpg" },
    { image: "assets/galerie/commons/th-45.jpg", legende: "CSD Berlin, 2023", credit: "Leonhard Lenz · CC0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_at_Christopher_Street_Day_Berlin_2023-07-22_50.jpg" },
    { image: "assets/galerie/commons/th-46.jpg", legende: "CSD Berlin, 2023", credit: "Leonhard Lenz · CC0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_at_Christopher_Street_Day_Berlin_2023-07-22_90.jpg" },
    { image: "assets/galerie/commons/th-47.jpg", legende: "Tom, Deutscher Fernsehpreis 2023", cadrage: "center 30%", credit: "Superbass · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:2023-09-28-Bill_und_Tom_Kaulitz-Deutscher_Fernsehpreis_2023_-0338_(cropped).jpg" },
    { image: "assets/galerie/commons/th-48.jpg", legende: "Bill, 2023", cadrage: "center 20%", credit: "Superbass · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:2023-09-28-Bill_Kaulitz-Deutscher_Fernsehpreis_2023_-0348_(cropped)_(cropped).jpg" },
    { image: "assets/galerie/commons/th-49.jpg", legende: "Superbloom Festival, Munich 2024", cadrage: "center 2%", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1240.jpg" },
    { image: "assets/galerie/commons/th-50.jpg", legende: "Superbloom Festival 2024", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1255.jpg" },
    { image: "assets/galerie/commons/th-51.jpg", legende: "Superbloom Festival 2024", cadrage: "center 2%", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1298.jpg" },
    { image: "assets/galerie/commons/th-52.jpg", legende: "Superbloom Festival 2024", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1340.jpg" },
    { image: "assets/galerie/commons/th-53.jpg", legende: "Superbloom Festival 2024", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1349.jpg" },
    { image: "assets/galerie/commons/th-54.jpg", legende: "Tom, Superbloom Festival 2024", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1358.jpg" },
    { image: "assets/galerie/commons/th-55.jpg", legende: "Superbloom Festival 2024", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1371.jpg" },
    { image: "assets/galerie/commons/th-56.jpg", legende: "Superbloom Festival 2024", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1427.jpg" },
    { image: "assets/galerie/commons/th-57.jpg", legende: "Superbloom Festival 2024", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1453.jpg" },
    { image: "assets/galerie/commons/th-58.jpg", legende: "Superbloom Festival 2024", credit: "Moiyeah · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_Superbloom-Festival_2024_-_DSC1588.jpg" },
    { image: "assets/galerie/commons/th-60.jpg", legende: "Bill & Tom, Radio Regenbogen Award 2026", cadrage: "center 15%", credit: "Sven Mandel · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_2026100_191125_2026-04-10_Radio_Regenbogen_Award_2026_-_Sven_-_1D_X_MK_II_-_0226_-_AK8I5540.jpg" },
    { image: "assets/galerie/commons/th-61.jpg", legende: "Bill & Tom sur le tapis rouge, avril 2026", cadrage: "center 15%", credit: "Sven Mandel · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_2026100_191216_2026-04-10_Radio_Regenbogen_Award_2026_-_Sven_-_1D_X_MK_II_-_0235_-_AK8I5549.jpg" },
    { image: "assets/galerie/commons/th-62.jpg", legende: "Tokio Hotel, Radio Regenbogen Award 2026", cadrage: "center 20%", credit: "Sven Mandel · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_2026100_191236_2026-04-10_Radio_Regenbogen_Award_2026_-_Sven_-_1D_X_MK_II_-_0141_-_B70I7954.jpg" },
    { image: "assets/galerie/commons/th-63.jpg", legende: "Tokio Hotel, Europa-Park 2026", cadrage: "center 20%", credit: "Sven Mandel · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tokio_Hotel_-_2026100_191245_2026-04-10_Radio_Regenbogen_Award_2026_-_Sven_-_1D_X_MK_II_-_0161_-_B70I7974.jpg" },
    // --- tes photos de concert : protégées par des droits → visibles seulement sur ton ordinateur (local: true)
    //     tant que tu n'as pas l'accord du photographe. Enlève « local: true » une fois l'accord obtenu.
    { image: "assets/galerie/prive/concert-2026-scene.jpg", legende: "Tokio Hotel en concert", credit: "Photo : imago images", local: true },
    { image: "assets/galerie/prive/concert-adidas-arena.jpg", legende: "Bill à l'Adidas Arena", cadrage: "center 30%", credit: "Photo : Farah Siblini / Rock Ur Life", local: true }
  ],

  // Vidéos YouTube affichées en bas du Lecteur : colle simplement le lien de la vidéo.
  // (On peut aussi coller les liens directement dans les lignes sous les vidéos, sur le site :
  //  ils ne sont alors gardés que dans ton navigateur.)
  // fixe: true → la vidéo est verrouillée : sa ligne de lien ne peut pas être modifiée sur le site.
  // Exemple : { lien: "https://youtu.be/XXXXXXXXXXX", titre: "Durch den Monsun" }
  // Les cases vides s'affichent en [VIDÉO n] (voir cadresVideos).
  videos: [
    { lien: "https://youtu.be/S_Sy5-sOodA?si=wVfYsysI-8aZfkjs", titre: "", fixe: true },
    { lien: "https://youtu.be/suRNNOeDIEA?si=ajBXNbQcCork-7Lc", titre: "", fixe: true },
    { lien: "https://youtu.be/rdTyUamjssc?si=7ZC7CdYdcZUXyFmu", titre: "", fixe: true },
    { lien: "https://youtu.be/eJ2zsclf93Q?si=-_CUsrYmX0XAgSnp", titre: "", fixe: true },
    { lien: "https://youtu.be/L-6u66Y6ofc?si=XF0tdP0-3tZk0lo1", titre: "", fixe: true },
    { lien: "https://youtu.be/0ODdhNH0n8U?si=qFxTSd8pmBOZcmQK", titre: "", fixe: true },
    { lien: "https://youtu.be/Le_IyYLrUtQ?si=ZTJTo5L169GHLcVv", titre: "", fixe: true },
    { lien: "https://youtu.be/NTwYdiuQa34?si=oB0HfnOSdEyYR8IL", titre: "", fixe: true },
    { lien: "https://youtu.be/ndEeA-cMxWw?si=6OWRJjfzZFP2Bf2P", titre: "", fixe: true },
    { lien: "https://youtu.be/TnUJ1vU0npI?si=yBEg0fzOjQE_y7T1", titre: "", fixe: true },
    { lien: "https://youtu.be/yNBFkANEd5M?si=gRnKIfQh41vvA-TF", titre: "", fixe: true },
    // --- leurs autres clips officiels, des plus anciens aux plus récents (vérifiés sur les chaînes officielles) ---
    { lien: "https://youtu.be/UISQF9uHEv0", titre: "Rette mich", fixe: true },
    { lien: "https://youtu.be/bdKvsfGpe98", titre: "An deiner Seite (Ich bin da)", fixe: true },
    { lien: "https://youtu.be/waXx9k7_2_0", titre: "Scream", fixe: true },
    { lien: "https://youtu.be/WhIlqBqRtuw", titre: "Automatic", fixe: true },
    { lien: "https://youtu.be/_lwKrXd0PGA", titre: "Automatisch", fixe: true },
    { lien: "https://youtu.be/zlLkscjDWsA", titre: "World Behind My Wall", fixe: true },
    { lien: "https://youtu.be/PaLRK_sXOVQ", titre: "Run, Run, Run", fixe: true },
    { lien: "https://youtu.be/SnD-DIwXdyY", titre: "Girl Got A Gun", fixe: true },
    { lien: "https://youtu.be/viui1gcbe4Y", titre: "Love Who Loves You Back", fixe: true },
    { lien: "https://youtu.be/Fx7H9lEbU-0", titre: "Feel It All", fixe: true },
    { lien: "https://youtu.be/hBIj-rFpRBw", titre: "Something New", fixe: true },
    { lien: "https://youtu.be/oyIDAzXoliA", titre: "What If", fixe: true },
    { lien: "https://youtu.be/tYaRFeBc7h8", titre: "Boy Don't Cry", fixe: true },
    { lien: "https://youtu.be/ImFy4NPewGA", titre: "Easy", fixe: true },
    { lien: "https://youtu.be/h5ONpKUHaiA", titre: "Melancholic Paradise", fixe: true },
    { lien: "https://youtu.be/Q8fW1N7eSPA", titre: "When It Rains It Pours", fixe: true },
    { lien: "https://youtu.be/GuDMfRr6rR0", titre: "Chateau", fixe: true },
    { lien: "https://youtu.be/zWvbtxDlDoA", titre: "Durch den Monsun 2020", fixe: true },
    { lien: "https://youtu.be/0kL4eCpSKWs", titre: "Monsoon 2020", fixe: true },
    { lien: "https://youtu.be/3taPdov5Sps", titre: "Berlin", fixe: true },
    { lien: "https://youtu.be/DgyHaHCnhyo", titre: "White Lies", fixe: true },
    { lien: "https://youtu.be/NaqARae4pb8", titre: "Behind Blue Eyes", fixe: true },
    { lien: "https://youtu.be/7bcVNojhdI8", titre: "Here Comes The Night", fixe: true },
    { lien: "https://youtu.be/XkqD6p5qMm0", titre: "Bad Love", fixe: true },
    { lien: "https://youtu.be/pukVU5HLhgA", titre: "When We Were Younger", fixe: true },
    { lien: "https://youtu.be/seWJ85ZxBUI", titre: "The Weekend", fixe: true },
    { lien: "https://youtu.be/tXJiIikSf5g", titre: "Home", fixe: true },
    { lien: "https://youtu.be/S8jfcrjR5hM", titre: "Your Christmas", fixe: true },
    { lien: "https://youtu.be/YtBO_szeFdA", titre: "How to Love", fixe: true },
    { lien: "https://youtu.be/BUSvq7ZhCgc", titre: "California Nights", fixe: true },
    { lien: "https://youtu.be/IQSo7ZZDEew", titre: "Memory Lane", fixe: true },
    { lien: "https://youtu.be/w0piZCnpxZo", titre: "Without You", fixe: true },
    { lien: "https://youtu.be/BH40hJ3v6_Q", titre: "Dye My Hair", fixe: true },
    { lien: "https://youtu.be/3eyrNpGIlFw", titre: "Perfect Ending", fixe: true }
  ],

  // Nombre de cases vidéo en bas du Lecteur (les liens sont rangés par pages de 8).
  cadresVideos: 48,

  // Rubrique Archive : des dossiers, chacun avec ses vidéos (même principe que « videos » : lien, titre, fixe).
  // « cases » = nombre de cases vidéo dans le dossier. Pour un nouveau dossier, ajoute un bloc { nom, cases, videos }.
  archive: [
    {
      nom: "Episodes",
      cases: 60,
      // tous les épisodes « Tokio Hotel TV » de leur chaîne YouTube officielle, du plus ancien au plus récent
      videos: [
        { lien: "https://youtu.be/fJkGlfyFioM", titre: "Tokio Hotel TV [Trailer]", fixe: true },
        { lien: "https://youtu.be/pROamuH6LCU", titre: "Tokio Hotel TV [Episode 1]", fixe: true },
        { lien: "https://youtu.be/RsUwnu9pGg0", titre: "Tokio Hotel TV [Episode 2]", fixe: true },
        { lien: "https://youtu.be/9gcniFQyXfg", titre: "Tokio Hotel TV [Episode 3]", fixe: true },
        { lien: "https://youtu.be/cMcI-gl2ov0", titre: "Tokio Hotel TV [Episode 4] MTV EMA", fixe: true },
        { lien: "https://youtu.be/VBda46wHEh0", titre: "Tokio Hotel TV [Episode 5] Paris", fixe: true },
        { lien: "https://youtu.be/34zSYeHHodM", titre: "Tokio Hotel TV [Episode 6] Scream America", fixe: true },
        { lien: "https://youtu.be/3Tu3k1V2V04", titre: "Tokio Hotel TV [Episode 7] MTV EMA Part 2", fixe: true },
        { lien: "https://youtu.be/h8h0qS1vCwE", titre: "Tokio Hotel TV [Episode 8] Israel Part 2", fixe: true },
        { lien: "https://youtu.be/419-Yf6d-cU", titre: "Tokio Hotel TV [Episode 9] Behind The Scenes", fixe: true },
        { lien: "https://youtu.be/pOdH0IBZ6So", titre: "Tokio Hotel TV [Episode 10] Touring Europe Part 1", fixe: true },
        { lien: "https://youtu.be/HNdCBxCJt1A", titre: "Tokio Hotel TV [Episode 11]", fixe: true },
        { lien: "https://youtu.be/YL7i5fLB0ww", titre: "Tokio Hotel TV [Episode 12]", fixe: true },
        { lien: "https://youtu.be/HaebdfZTtxQ", titre: "Tokio Hotel TV [Episode 13]", fixe: true },
        { lien: "https://youtu.be/-mVMvg_sNy0", titre: "Tokio Hotel TV [Episode 14]", fixe: true },
        { lien: "https://youtu.be/yu4sPq0RgiE", titre: "Tokio Hotel TV [Episode 15] Montreal Part 1", fixe: true },
        { lien: "https://youtu.be/eI-cnlmbLUU", titre: "Tokio Hotel TV [Episode 16]", fixe: true },
        { lien: "https://youtu.be/gD41JTRrf1M", titre: "Tokio Hotel TV [Episode 17] Toronto Part 1", fixe: true },
        { lien: "https://youtu.be/cW3Sk2mJXPc", titre: "Tokio Hotel TV [Episode 18] Toronto Part 2", fixe: true },
        { lien: "https://youtu.be/ptYqSntkD2E", titre: "Tokio Hotel TV [Episode 19] LA Part 1", fixe: true },
        { lien: "https://youtu.be/QwRHzM0w0CY", titre: "Tokio Hotel TV [Episode 20] LA Part 2", fixe: true },
        { lien: "https://youtu.be/zXb8KuF3Hrk", titre: "Tokio Hotel TV [Episode 21] NYC Part 1", fixe: true },
        { lien: "https://youtu.be/tsKZSqh6M2Q", titre: "Tokio Hotel TV [Episode 22] NYC Part 2", fixe: true },
        { lien: "https://youtu.be/zE74wJPfgXQ", titre: "Tokio Hotel TV [Episode 23] TH in Germany - Part 1", fixe: true },
        { lien: "https://youtu.be/-8ALdVmt6OI", titre: "Tokio Hotel TV [Episode 24] TH in Germany - Part 2", fixe: true },
        { lien: "https://youtu.be/70AoX9y_MqI", titre: "Tokio Hotel TV [Episode 25] TH Special - SCREAM U.S.", fixe: true },
        { lien: "https://youtu.be/1v_3xuG_kDg", titre: "Tokio Hotel TV [Episode 26] Back in the States Part 1", fixe: true },
        { lien: "https://youtu.be/CmD-r31Ns4E", titre: "Tokio Hotel TV [Episode 27] Back in the States Part 2", fixe: true },
        { lien: "https://youtu.be/Aa6lpNXJZ-o", titre: "Tokio Hotel TV [Episode 28] TH in Europe - Comet 2008", fixe: true },
        { lien: "https://youtu.be/BpBuI151oPw", titre: "Tokio Hotel TV [Episode 29] Exploring the States!", fixe: true },
        { lien: "https://youtu.be/k-3otx4XXHA", titre: "Tokio Hotel TV [Episode 30] Rock in Rio Lisbon", fixe: true },
        { lien: "https://youtu.be/WSY5NMC49fQ", titre: "Tokio Hotel TV [Episode 31] LA Tripping and UK Fan Action", fixe: true },
        { lien: "https://youtu.be/etpBymjqEPc", titre: "Tokio Hotel TV [Episode 32] Hot Topics at Hot Topic", fixe: true },
        { lien: "https://youtu.be/hxNVkKqKB5s", titre: "Tokio Hotel TV [Episode 33] Interview Above the Clouds", fixe: true },
        { lien: "https://youtu.be/yggXju9YbxA", titre: "Tokio Hotel TV [Episode 34] Parc des Princes on Fire!", fixe: true },
        { lien: "https://youtu.be/2Yvu0pYGSIc", titre: "Tokio Hotel TV [Episode 35] Rocking Modena & Future Plans", fixe: true },
        { lien: "https://youtu.be/O0qbVKNEVaY", titre: "Tokio Hotel TV [Episode 36] Bill's Private Party in Geneva!", fixe: true },
        { lien: "https://youtu.be/f9kKo3NHm-Q", titre: "Tokio Hotel TV [Episode 37] Rocking Out at Werchter!", fixe: true },
        { lien: "https://youtu.be/-43IKagjxl4", titre: "Tokio Hotel TV [Episode 38] Tokio Hotel's Private Airline", fixe: true },
        { lien: "https://youtu.be/9DTw3_2_wpY", titre: "Tokio Hotel TV [Episode 39] Making of \"Monsoon\"!", fixe: true },
        { lien: "https://youtu.be/1BoOBNs5vtY", titre: "Tokio Hotel TV [Episode 40] NYC Photo Booth Adventures!", fixe: true },
        { lien: "https://youtu.be/f9va1wVNizE", titre: "Tokio Hotel TV [Episode 41] Shopping Madness with Bill!", fixe: true },
        { lien: "https://youtu.be/RGoiN4O0ZC0", titre: "Tokio Hotel TV [Episode 42] San Fran Sightseeing with Georg", fixe: true },
        { lien: "https://youtu.be/BYlz9UPp4Sw", titre: "Tokio Hotel TV [Episode 43] MTV VMA 2008", fixe: true },
        { lien: "https://youtu.be/4JgEl--QHlY", titre: "Tokio Hotel TV [Episode 44] Tokio Hotel in Viva Mexico!!", fixe: true },
        { lien: "https://youtu.be/bF23Y-FTNpw", titre: "Tokio Hotel TV [Episode 45] Chillin' In Vegas!!!", fixe: true },
        { lien: "https://youtu.be/3poKxx6jeII", titre: "Tokio Hotel TV [Episode 46] Backstage Stories!", fixe: true },
        { lien: "https://youtu.be/qsKq3jc0zdQ", titre: "Tokio Hotel TV [Episode 47] From Mexico City to Los Angeles", fixe: true },
        { lien: "https://youtu.be/MHPXFbr9gMg", titre: "Tokio Hotel TV [Episode 48] Tokio Hotel on Jimmy Kimmel LIVE", fixe: true },
        { lien: "https://youtu.be/P_YuruvGlmk", titre: "Tokio Hotel TV [Episode 49] On Tour In The US !", fixe: true },
        { lien: "https://youtu.be/1eTJKyz5MsM", titre: "Tokio Hotel TV [Episode 50] Root Beer & Big Cinema on KIIS FM", fixe: true },
        { lien: "https://youtu.be/aB6AbxBEY5U", titre: "Tokio Hotel TV [Episode 51] Summer Feeling at the Pool!", fixe: true },
        { lien: "https://youtu.be/pfqAHhJ5IDY", titre: "Tokio Hotel TV [Episode 52] Cooking For Dummies!", fixe: true },
        { lien: "https://youtu.be/wpL9WPcLe8w", titre: "Tokio Hotel TV DVD - U.S. Trailer", fixe: true },
        { lien: "https://youtu.be/TYOd4WHcL1o", titre: "Tokio Hotel TV - Caught on Camera", fixe: true },
        { lien: "https://youtu.be/_yDZDnAv69Y", titre: "Party, Fans and a Table Dance - Tokio Hotel TV Special!", fixe: true },
        { lien: "https://youtu.be/F-xRXnT-UxU", titre: "Athens: The Concert Spirit Returns! - Tokio Hotel TV", fixe: true },
        { lien: "https://youtu.be/aMDh2PsRv9g", titre: "Fast Food & NYC Adventures - Tokio Hotel TV", fixe: true },
        { lien: "https://youtu.be/djb8Q75K-6s", titre: "Sexy Pool Talk - Tokio Hotel TV", fixe: true },
        { lien: "https://youtu.be/i-ZRtymFcmk", titre: "A1 Secret Test Drive - Tokio Hotel TV", fixe: true },
      ]
    },
    {
      nom: "Story",
      cases: 18,
      // leur histoire racontée par eux : EPK, messages, coulisses et Tokio Hotel TV HISTORY (chaîne officielle)
      videos: [
        { lien: "https://youtu.be/Gpk3X9xNivM", titre: "Tokio Hotel EPK (2007)", fixe: true },
        { lien: "https://youtu.be/1td9cXJ4MBo", titre: "Thank You!!! (2008)", fixe: true },
        { lien: "https://youtu.be/astbvXKnNBE", titre: "Tokio Hotel Concerts in Europe (2008)", fixe: true },
        { lien: "https://youtu.be/ukPuvu54xVU", titre: "Leur tournée aux États-Unis, août 2008", fixe: true },
        { lien: "https://youtu.be/WRh51938-dk", titre: "VMA 2008 : message de Tokio Hotel", fixe: true },
        { lien: "https://youtu.be/rCNND26yk3M", titre: "Tokio Hotel Fandomania (2008)", fixe: true },
        { lien: "https://youtu.be/cFF7oB_YGTo", titre: "Message de Noël 2008", fixe: true },
        { lien: "https://youtu.be/PuiuUw5j0rk", titre: "Message pour la Journée mondiale du sida (2009)", fixe: true },
        { lien: "https://youtu.be/kyRC_oJ2GXw", titre: "Georg essaie de donner une interview (2009)", fixe: true },
        { lien: "https://youtu.be/Bu6gf2r4VE4", titre: "Unbekannte Kreaturen… (bande-annonce du DVD, 2010)", fixe: true },
        { lien: "https://youtu.be/AzAXjj02-ZM", titre: "Unknown Creatures… (DVD trailer, 2010)", fixe: true },
        { lien: "https://youtu.be/C3ndGZVFDB4", titre: "Bill & Tom : shooting pour Vogue (2010)", fixe: true },
        { lien: "https://youtu.be/dzEI_afTA0U", titre: "Tokio Hotel TV HISTORY [Part 1] Schrei (2005)", fixe: true },
        { lien: "https://youtu.be/8Ecx-4pU-1Q", titre: "Tokio Hotel TV HISTORY [Part 2] Zimmer 483 (2007)", fixe: true },
        { lien: "https://youtu.be/0iZy2MpaMSI", titre: "Tokio Hotel TV HISTORY [Part 3] Scream (2007)", fixe: true },
        { lien: "https://youtu.be/rfTPxO01sjk", titre: "Tokio Hotel TV HISTORY [Part 4] Humanoid (2009)", fixe: true },
        { lien: "https://youtu.be/M1PClowTT6s", titre: "Tokio Hotel Christmas Greetings (2010)", fixe: true },
        { lien: "https://youtu.be/7oMelEP8QuM", titre: "Tokio Hotel Weihnachtsgruß (2010)", fixe: true }
      ]
    }
  ],

  // Nombre de cadres dans la Galerie (les cadres sans photo affichent [PHOTO n]).
  cadresGalerie: 12,

  // Numéro de visiteur de départ (le compteur ajoute tes visites).
  visiteurDepart: 0,

  // Skin par défaut : "blackstar", "violet", "cyber" ou "silver".
  skin: "blackstar",

  // Adresse e-mail de contact, affichée dans « À propos » et dans les pages
  // Conditions / Confidentialité (obligatoire pour l'App Store et Google Play).
  // Mets ici une adresse que tu veux bien rendre publique. Laisse "" pour la cacher.
  contact: "tokiohotelfancenter@gmail.com"
};
