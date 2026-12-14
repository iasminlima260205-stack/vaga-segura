document.getElementById('verificar').addEventListener('click', () => {
    const resultado =
document.getElementById('resultado');
resultado.textContent = 'Analisando...';
resultado.style.color = 'black';

chrome.tabs.query({ active: true,currentWindow:true }, (tabs) => {
    chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        func: () =>
    document.body.innerText.toLocaleLowerCase()
    }, (results) => {
    const url = tabs[0].url ||  '';
    const texto = (results[0].results || '')
    
let pontos = 0;
let motivos = [];

  if (url.includes('bit.ly') || 
url.includes('tinyurl') ||
url.includes('t.me') ||
url.includes('wa.me')) {
    pontos += 3;
    motivos.push('Link encurtado / Whatsapp / Telegram');
}
if (url.includes('trabalhe') ||
url.includes('vaga') ||
url.includes('emprego')) {
    pontos+= 1;
}
if (texto.includes('pix') ||
texto.includes('taxa') ||
texto.includes('pagamento antecipado') ||
texto.includes('deposito')) {
    pontos += 1;
    motivos.push('promessa de ganho alto por dia');
}
if (texto.includes('sem experiencia') || texto.includes('sem experiencia')) {
    pontos += 1;
    motivos.push('Diz que não precisa de experiencia');
}
resultado.style.display = 'block'; if(pontos >= 4){
    resultado.className = 'vermelho';
    resultado.innerHTML = 'ALTO RISCO DE GOLPE!<br><small>';
} else if(pontos >= 2) {
    resultado.className = 'amarelo';
    resultado.innerHTML = ' ATENÇÃO - FIQUE ATENTA<br><small>';
} else {
    resultado.className = 'verde';
    resultado.innerHTML = ' PARECE SEGURA<br><small>Nenhum sinal forte de golpe encontrado</small>';
  }
});
});
});

