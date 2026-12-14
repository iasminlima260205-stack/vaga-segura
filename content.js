function colocarAviso() {
if (document.getElementById("vaga-segura-aviso")) return;

const botoes = document.querySelectorAll("button");
let botaoCandidatar = null;
for (const b of botoes) {
if (b.textContent.includes("Candidatar")) {
botaoCandidatar = b;
break;
}
}
if (!botaoCandidatar) return;

const aviso = document.createElement("div");
aviso.id = "vaga-segura-aviso";
aviso.textContent = "✅ VAGA SEGURA - Verificada pela Vaga Segura";
aviso.style.cssText = "background:#dcfce7;border:2px solid #16a34a;color:#166534;padding:12px;border-radius:10px;font-weight:700;font-size:14px;margin-bottom:10px;text-align:center;";
botaoCandidatar.parentElement.insertBefore(aviso, botaoCandidatar);
}

setInterval(colocarAviso, 1000);