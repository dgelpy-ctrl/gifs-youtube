// Pega aquí tu API key gratuita de Giphy (developers.giphy.com)
const API_KEY = "PEGA_AQUI_TU_API_KEY";

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type !== "buscar") return;

  const base = "https://api.giphy.com/v1/gifs/";
  const url = msg.texto
    ? `${base}search?api_key=${API_KEY}&limit=24&q=${encodeURIComponent(msg.texto)}`
    : `${base}trending?api_key=${API_KEY}&limit=24`;

  fetch(url)
    .then((r) => r.json())
    .then((d) => {
      const gifs = (d.data || []).map((g) => ({
        preview: g.images.fixed_height_small.url,
        url: g.images.original.url,
      }));
      sendResponse({ gifs });
    })
    .catch((e) => sendResponse({ error: String(e) }));

  return true; // respuesta asíncrona
});
