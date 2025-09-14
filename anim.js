// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Un día, viniste a mí y me sonreiste", time: 15 },
  { text: "Poco a poco mi corazón se enamoró de tí", time: 18 },
  { text: "Como una estrella que brilla intesamente", time: 27 },
  { text: "Iluminando la noche oscura", time: 32 },
  { text: "Tu presencia me deslumbra los ojos", time: 33 },
  { text: "Sonriendo como una cálida primavera", time: 41 },
  { text: "Siempre sonriendo brillantemente", time: 47 },
  { text: "Quiero sostenerte en mi corazón", time: 54 },
  { text: "Te confieso", time: 59 },
  { text: "Mi encantadora amante", time: 67 },
  { text: "Tú eres con la que he estado soñando", time: 72 },
  { text: "Paso a paso", time: 78 },
  { text: "Me acerco a ti", time: 83 },
  { text: "Tú eres con la que he estado soñando", time: 91 },
  { text: "Como una estrella que brilla intensamente", time: 97 },
  { text: "Brillando como la cálida luz de la luna", time: 103 },
  { text: "En una larga oscuridad", time: 106 },
  { text: "Tu sonrisa ilumina mi mundo", time: 150 },
  { text: "Este amor es tan verdadero", time: 154 },
  { text: "Enviado desde arriba", time: 159 },
  { text: "Te confieso", time: 162 },
  { text: "Mi encantadora amante", time: 163 },
  { text: "Tu eres con la que siempre he estado soñando", time: 170 },
  { text: "Por favor quedate conmigo.", time: 176 },
  { text: "Tu amor es un dulce sueño", time: 140 },
];


function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    
    var fadeInDuration = 0.1; 
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

   
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);



function ocultarTitulo() {
  var titulo = document.querySelector(".titulo-1");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; 
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); 
}

function ocultarTitulo2() {
  var titulo = document.querySelector(".titulo-2");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; 
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); 
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 190000);
setTimeout(ocultarTitulo2, 190000);