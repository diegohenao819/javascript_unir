function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// ---------- EJERCICIOS JAVASCRIPT ----------

document.addEventListener("DOMContentLoaded", function () {
  // --- JS 1: Palíndromo ---
  const palindromeInput = document.getElementById("palindromeInput");
  const palindromeBtn = document.getElementById("palindromeBtn");
  const palindromeResult = document.getElementById("palindromeResult");

  palindromeBtn.addEventListener("click", function () {
    const rawText = palindromeInput.value.trim();
    if (!rawText) {
      palindromeResult.textContent = "Por favor, introduce un texto.";
      return;
    }

    const cleaned = normalizeText(rawText).replace(/[^a-z0-9]/g, "");
    const reversed = cleaned.split("").reverse().join("");

    if (cleaned && cleaned === reversed) {
      palindromeResult.textContent = `✅ "${rawText}" es un palíndromo.`;
    } else {
      palindromeResult.textContent = `❌ "${rawText}" no es un palíndromo.`;
    }
  });

  // --- JS 2: Número mayor ---
  const num1Input = document.getElementById("num1");
  const num2Input = document.getElementById("num2");
  const compareBtn = document.getElementById("compareBtn");
  const compareResult = document.getElementById("compareResult");

  compareBtn.addEventListener("click", function () {
    const value1 = num1Input.value;
    const value2 = num2Input.value;

    if (value1 === "" || value2 === "") {
      compareResult.textContent = "Introduce ambos números para compararlos.";
      return;
    }

    const n1 = Number(value1);
    const n2 = Number(value2);

    if (isNaN(n1) || isNaN(n2)) {
      compareResult.textContent =
        "Los valores introducidos deben ser números válidos.";
      return;
    }

    if (n1 > n2) {
      compareResult.textContent = `🔹 El mayor es ${n1}.`;
    } else if (n2 > n1) {
      compareResult.textContent = `🔹 El mayor es ${n2}.`;
    } else {
      compareResult.textContent = "➗ Ambos números son iguales.";
    }
  });

  // --- JS 3: Vocales presentes ---
  const vowelsPhrase = document.getElementById("vowelsPhrase");
  const vowelsBtn = document.getElementById("vowelsBtn");
  const vowelsResult = document.getElementById("vowelsResult");

  vowelsBtn.addEventListener("click", function () {
    const phrase = vowelsPhrase.value.trim();
    if (!phrase) {
      vowelsResult.textContent = "Escribe una frase para analizar las vocales.";
      return;
    }

    const normalized = normalizeText(phrase);
    const vowels = ["a", "e", "i", "o", "u"];
    const present = new Set();

    for (const char of normalized) {
      if (vowels.includes(char)) {
        present.add(char);
      }
    }

    if (present.size === 0) {
      vowelsResult.textContent = "No se han encontrado vocales en la frase.";
    } else {
      vowelsResult.textContent = `Vocales presentes: ${Array.from(present).join(
        ", "
      )}.`;
    }
  });

  // --- JS 4: Conteo de vocales ---
  const vowelCountPhrase = document.getElementById("vowelCountPhrase");
  const vowelCountBtn = document.getElementById("vowelCountBtn");
  const vowelCountResult = document.getElementById("vowelCountResult");

  vowelCountBtn.addEventListener("click", function () {
    const phrase = vowelCountPhrase.value.trim();
    if (!phrase) {
      vowelCountResult.textContent =
        "Escribe una frase para contar las vocales.";
      return;
    }

    const normalized = normalizeText(phrase);
    const counts = { a: 0, e: 0, i: 0, o: 0, u: 0 };

    for (const char of normalized) {
      if (counts.hasOwnProperty(char)) {
        counts[char]++;
      }
    }

    let output = "Conteo de vocales:\n";
    for (const [vowel, count] of Object.entries(counts)) {
      output += `${vowel}: ${count}\n`;
    }

    vowelCountResult.textContent = output.trim();
  });

  // ---------- ANIMACIÓN DEL TÍTULO ----------
  (function animatedHeaderTitle() {
    const titleEl = document.querySelector(".header__title");
    if (!titleEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const rawText = titleEl.textContent || titleEl.innerText;
    const chars = Array.from(rawText);

    titleEl.innerHTML = "";
    chars.forEach((ch) => {
      const span = document.createElement("span");
      span.className = "title-letter";
      span.textContent = ch;
      titleEl.appendChild(span);
    });

    if (prefersReduced) {
      const all = titleEl.querySelectorAll(".title-letter");
      all.forEach((s) => s.classList.add("visible"));
      return;
    }

    const letters = Array.from(titleEl.querySelectorAll(".title-letter"));
    const perLetterMs = 80; // time between letters
    const pauseAfter = 900; // pause after full reveal before restarting

    function runOnce() {
  
      letters.forEach((el, i) => {
        setTimeout(() => el.classList.add("visible"), i * perLetterMs);
      });
      const total = letters.length * perLetterMs + pauseAfter;
      setTimeout(() => {
        letters.forEach((el, i) => {
          // stagger the hiding slightly for a nicer effect
          setTimeout(
            () => el.classList.remove("visible"),
            i * (perLetterMs / 2)
          );
        });
      }, total);

      const hideDuration = letters.length * (perLetterMs / 2);
      setTimeout(runOnce, total + hideDuration + 300);
    }

    runOnce();
  })();

  
  // ---------- EJERCICIOS AJAX ----------

  const urlInput = document.getElementById("urlInput");
  const showContentBtn = document.getElementById("showContentBtn");
  const requestState = document.getElementById("requestState");
  const statusCode = document.getElementById("statusCode");
  const responseContent = document.getElementById("responseContent");
  const responseHeaders = document.getElementById("responseHeaders");

  // AJAX 1: Al cargar, mostrar URL de la propia página
  urlInput.value = window.location.href;

  function readyStateToText(readyState) {
    switch (readyState) {
      case 0:
        return "0 - No iniciada";
      case 1:
        return "1 - Cargando (open)";
      case 2:
        return "2 - Cabeceras recibidas";
      case 3:
        return "3 - Descargando datos (cargando respuesta)";
      case 4:
        return "4 - Completada";
      default:
        return readyState.toString();
    }
  }

  showContentBtn.addEventListener("click", function () {
    const url = urlInput.value.trim();

    if (!url) {
      requestState.textContent = "Introduce una URL válida.";
      return;
    }

    const xhr = new XMLHttpRequest();

    // Reiniciar zonas
    requestState.textContent = "Inicializando petición…";
    statusCode.textContent = "—";
    responseContent.textContent = "Esperando respuesta del servidor…";
    responseHeaders.textContent = "Esperando cabeceras…";

    xhr.onreadystatechange = function () {
      requestState.textContent = readyStateToText(xhr.readyState);

      if (xhr.readyState === 4) {
        const codeText = `${xhr.status} - ${
          xhr.statusText || "Sin texto de estado"
        }`;
        statusCode.textContent = codeText;

        // AJAX 4: mostrar cabeceras
        const headers = xhr.getAllResponseHeaders();
        responseHeaders.textContent = headers || "(Sin cabeceras devueltas)";

        // AJAX 2: mostrar contenidos
        if (xhr.status >= 200 && xhr.status < 300) {
          responseContent.textContent = xhr.responseText || "(Respuesta vacía)";
        } else {
          responseContent.textContent = `Error al cargar la URL.\n${codeText}`;
        }
      }
    };

    xhr.onerror = function () {
      requestState.textContent = "Error de red";
      statusCode.textContent = "—";
      responseContent.textContent =
        "Se ha producido un error de red (la petición no pudo completarse).";
      responseHeaders.textContent = "(No hay cabeceras debido al error de red)";
    };

    // AJAX 2 + 3: abrir y enviar petición
    xhr.open("GET", url, true);
    xhr.send();
  });
});
