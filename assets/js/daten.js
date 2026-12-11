/* ==========================================================================
   Weihnachtsseite LBHB 2026 - Inhalte
   --------------------------------------------------------------------------
   NUR DIESE DATEI MUSS GEPFLEGT WERDEN.

   youtubeId = der Teil der YouTube-Adresse nach "watch?v=" bzw. nach "youtu.be/".
   Beispiel:  https://youtu.be/AbCdEfGhIjK   ->   youtubeId: "AbCdEfGhIjK"
   Die Videos auf YouTube als "Nicht gelistet" hochladen.

   Solange youtubeId leer ist, wird die Person ausgeblendet
   (oder als "Gruß folgt" angezeigt, siehe ohneVideoAnzeigen).
   ========================================================================== */

window.WEIHNACHTEN = {
  // false = Personen ohne Video werden ausgeblendet (für den Livegang empfohlen)
  // true  = Personen ohne Video erscheinen mit dem Hinweis "Gruß folgt in Kürze"
  ohneVideoAnzeigen: true,

  // Begrüßungsvideo oben auf der Seite
  begruessung: {
    name: "Dr. Lukas Bischof",
    rolle: "Gründer und Geschäftsführer",
    foto: "assets/img/team/lukas-bischof.jpg",
    youtubeId: "xskOTJPkfag"
  },

  // Videogrüße der Trainer:innen (Reihenfolge = Reihenfolge auf der Seite)
  team: [
    {
      name: "Andrei Flueras",
      themen: "Projektmanagement, Führung, Konfliktmanagement",
      foto: "assets/img/team/andrei-flueras.jpg",
      youtubeId: "KBcJQJ-Sz4s"
    },
    {
      name: "Gabriele Holzner",
      themen: "Führung, Kommunikation, Change",
      foto: "assets/img/team/gabriele-holzner.jpg",
      youtubeId: "eb5NSuh1z0s"
    },
    {
      name: "Dr. Lukas Heierle",
      themen: "Projekt- und Changemanagement, hybride Zusammenarbeit",
      foto: "assets/img/team/lukas-heierle.jpg",
      youtubeId: "" // Video fehlt noch
    },
    {
      name: "Patricia Meyer",
      themen: "Projektmanagement, Selbstmanagement, interkulturelle Kompetenz",
      foto: "assets/img/team/patricia-meyer.jpg",
      youtubeId: "0OS1uCkMXRU"
    },
    {
      name: "Guido Neisemeier",
      themen: "Projekt-, Prozess- und Anforderungsmanagement",
      foto: "assets/img/team/guido-neisemeier.jpg",
      youtubeId: "gjhmK0ysWt8"
    },
    {
      name: "Dr. Johanna Scheel",
      themen: "Studiengangsentwicklung, KI, Hochschuldidaktik",
      foto: "assets/img/team/johanna-scheel.jpg",
      youtubeId: "gsLUP0rYlMw"
    },
    {
      name: "Lilia Tripodi",
      themen: "Kommunikation, Präsenz, Teamentwicklung",
      foto: "assets/img/team/lilia-tripodi.jpg",
      youtubeId: "PQaedKwiL2o"
    },
    {
      name: "Dr. Meike Zöger",
      themen: "Kommunikation, Führung, Teamentwicklung",
      foto: "assets/img/team/meike-zoeger.jpg",
      youtubeId: "pjG2Sq3swYQ"
    }
  ]
};
