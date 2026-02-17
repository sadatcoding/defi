// Tableau de citations
const quotes = [
  { text: "La seule façon de faire du bon travail est d’aimer ce que vous faites.", author: "Steve Jobs" },
  { text: "Le succès est de se coucher chaque soir avec l’âme en paix.", author: "Paulo Coelho" },
  { text: "Tout semble impossible jusqu’à ce qu’on le fasse.", author: "Nelson Mandela" },
  { text: "La créativité, c’est l’intelligence qui s’amuse.", author: "Albert Einstein" },
  { text: "Le futur appartient à ceux qui croient à la beauté de leurs rêves.", author: "Eleanor Roosevelt" },
  { text: "Ne regarde pas l’horloge ; fais comme elle, avance.", author: "Sam Levenson" },
  { text: "Rêve grand et ose échouer.", author: "Norman Vaughan" },
  { text: "La persévérance n’est pas une longue course, mais plusieurs petites courses une après l’autre.", author: "Walter Elliot" },
  { text: "Le succès n’est pas la clé du bonheur. Le bonheur est la clé du succès.", author: "Albert Schweitzer" },
  { text: "Commence là où tu es, utilise ce que tu as, fais ce que tu peux.", author: "Arthur Ashe" },
  { text: "La mort est un scandale au coeur de la vie.", author: "Camus"},
];

// Sélecteurs
const quoteEl   = document.getElementById('quote');
const authorEl  = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');
const copyBtn   = document.getElementById('copy');
const tweetBtn  = document.getElementById('tweet');
const restartBtn = document.getElementById('restart');
const fontSelect = document.getElementById('font-select');
const textColor = document.getElementById('text-color');
const bgColor = document.getElementById('bg-color');

// Création boutons supplémentaires
const fbBtn = document.createElement("button");
fbBtn.textContent = "Partager sur Facebook";
const waBtn = document.createElement("button");
waBtn.textContent = "Partager sur WhatsApp";
 const igBtn = document.createElement("button");
//   igBtn.textContent = "Partager sur Instagram";
 const tkBtn = document.createElement("button");
//   tkBtn.textContent = "Partager sur TikTok";
document.querySelector(".controls").append(fbBtn, waBtn,);

let rotation;

// ---- Machine à écrire ----
function typeQuote() {
  clearInterval(rotation); // stop rotation pendant animation
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  const text = `"${random.text}"`;
  const author = `— ${random.author}`;
  quoteEl.textContent = "";
  authorEl.textContent = "";
  let i = 0, j = 0;

  const typing = setInterval(() => {
    if (i < text.length) {
      quoteEl.textContent += text[i++];
    } else {
      clearInterval(typing);
      const typingAuthor = setInterval(() => {
        if (j < author.length) {
          authorEl.textContent += author[j++];
        } else {
          clearInterval(typingAuthor);
          rotation = setInterval(typeQuote, 10000); // relance rotation après animation
        }
      }, 50);
    }
  }, 50);
}

// ---- Copie dans le presse-papiers ----
function copyQuote() {
  const text = `${quoteEl.textContent} ${authorEl.textContent}`;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => alert("Citation copiée !"));
  } else {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    try { document.execCommand("copy"); alert("Citation copiée !"); } 
    catch { alert("Impossible de copier"); }
    document.body.removeChild(temp);
  }
}

// ---- Partages ----
function shareOnTwitter() {
  const txt = encodeURIComponent(`${quoteEl.textContent} ${authorEl.textContent}`);
  window.open(`https://twitter.com/intent/tweet?text=${txt}`, "_blank");
}
function shareOnFacebook() {
  const txt = encodeURIComponent(`${quoteEl.textContent} ${authorEl.textContent}`);
  window.open(`https://www.facebook.com/sharer/sharer.php?quote=${txt}`, "_blank");
}
function shareOnWhatsApp() {
  const txt = encodeURIComponent(`${quoteEl.textContent} ${authorEl.textContent}`);
  window.open(`https://api.whatsapp.com/send?text=${txt}`, "_blank");
}
 function shareOnInstagram() {
   alert("Instagram ne propose pas d'API publique. Le texte est copié, colle-le dans l'app.");
  copyQuote();
 }
 function shareOnTikTok() {
   alert("TikTok n'autorise pas l'ouverture d'un post avec texte pré-rempli. Citation copiée.");
  copyQuote();
 }

// ---- Écouteurs ----
newQuoteBtn.addEventListener('click', () => { clearInterval(rotation); typeQuote(); });
restartBtn.addEventListener('click', () => { clearInterval(rotation); rotation = setInterval(typeQuote, 10000); alert("Rotation automatique relancée !"); });
copyBtn.addEventListener('click', copyQuote);
tweetBtn.addEventListener('click', shareOnTwitter);
fbBtn.addEventListener('click', shareOnFacebook);
waBtn.addEventListener('click', shareOnWhatsApp);
igBtn.addEventListener('click', shareOnInstagram);
tkBtn.addEventListener('click', shareOnTikTok);
fontSelect.addEventListener('change', () => { quoteEl.style.fontFamily = fontSelect.value; });
textColor.addEventListener('input', () => { quoteEl.style.color = textColor.value; authorEl.style.color = textColor.value; });
bgColor.addEventListener('input', () => { document.body.style.background = bgColor.value; });

// ---- Au chargement ----
window.addEventListener('DOMContentLoaded', () => { typeQuote(); });
