(function () {
  if (document.getElementById("gifyt-boton")) return;

  const boton = document.createElement("button");
  boton.id = "gifyt-boton";
  boton.textContent = "GIF";

  const panel = document.createElement("div");
  panel.id = "gifyt-panel";
  panel.innerHTML = `
    <input id="gifyt-input" type="text" placeholder="Buscar GIFs..." />
    <div id="gifyt-aviso"></div>
    <div id="gifyt-resultados"></div>
  `;

  document.body.appendChild(boton);
  document.body.appendChild(panel);

  const input = panel.querySelector("#gifyt-input");
  const aviso = panel.querySelector("#gifyt-aviso");
  const resultados = panel.querySelector("#gifyt-resultados");

  function buscar(texto) {
    aviso.textContent = "Buscando...";
    chrome.runtime.sendMessage({ type: "buscar", texto }, (resp) => {
      resultados.innerHTML = "";
      if (!resp || resp.error) {
        aviso.textContent = "Error al buscar. Revisa tu API key.";
        return;
      }
      aviso.textContent = resp.gifs.length ? "Haz clic en un GIF para copiar su enlace" : "Sin resultados";
      resp.gifs.forEach((g) => {
        const img = document.createElement("img");
        img.src = g.preview;
        img.addEventListener("click", () => {
          navigator.clipboard.writeText(g.url).then(() => {
            aviso.textContent = "¡Enlace copiado! Pégalo donde quieras.";
          });
        });
        resultados.appendChild(img);
      });
    });
  }

  boton.addEventListener("click", () => {
    const abierto = panel.classList.toggle("abierto");
    if (abierto && !resultados.children.length) buscar("");
  });

  let temporizador;
  input.addEventListener("input", () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => buscar(input.value.trim()), 400);
  });
})();
