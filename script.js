const textarea = document.getElementById('config');
const titleInput = document.getElementById('title');
const shareUrlDiv = document.getElementById('shareUrl');
const urlText = document.getElementById('urlText');

window.onload = function() {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get('c');
  
  if (encoded) {
    textarea.value = decodeURIComponent(atob(encoded));
    textarea.readOnly = true;
    document.querySelectorAll('button')[0].style.display = 'none';
    titleInput.disabled = true;
  }
};

function saveConfig() {
  const text = textarea.value.trim();
  if (!text) {
    alert("❌ Inserisci almeno un config!");
    return;
  }

  const encodedText = btoa(encodeURIComponent(text));
  let url = `${window.location.origin}${window.location.pathname}?c=${encodedText}`;

  urlText.textContent = url;
  shareUrlDiv.style.display = 'block';

  navigator.clipboard.writeText(url);
  alert("✅ Link copiato! Puoi inviarlo.");
}

function copyUrl() {
  navigator.clipboard.writeText(urlText.textContent);
  alert("✅ Link copiato negli appunti!");
}

function newConfig() {
  if (confirm("Vuoi creare un nuovo config?")) {
    window.location.href = window.location.pathname;
  }
}