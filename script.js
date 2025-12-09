function verificarLink() {
 let link = document.getElementById("campoLink").value;
 let resultado = document.getElementById("resultado");
 if (link === "") {
 resultado.innerHTML = "Por favor, cole um link para verificar.";
 return;
 }
 let alertas = [];
 if (!link.startsWith("https://")) {
 alertas.push(" O link não usa HTTPS. Pode não ser seguro."); ⚠️
 }
 if (link.includes("'") || link.includes("--") || link.includes("1=1")) {
 alertas.push(" Possível tentativa de SQL Injection."); 🚨
 }
 let partes = link.split("/");
 let dominio = partes[2] || "";
 if (dominio.length < 4 || dominio.includes("free") || dominio.includes("click")) {
 alertas.push(" O domínio parece suspeito."); ⚠️
 }
 let palavras = ["premio", "ganhou", "senha", "banco", "verifique", "urgente"];
 palavras.forEach(p => {
 if (link.toLowerCase().includes(p)) {
 alertas.push(" Palavra suspeita detectada: " + p); ⚠️
 }
 });
 if (link.length > 120) {
 alertas.push(" Link muito longo e possivelmente enganoso."); ⚠️
 }
 if (alertas.length === 0) {
 resultado.innerHTML = "<h3> O link parece seguro.</h3>"; 👍
 } else {
 resultado.innerHTML = "<h3> Atenção! Problemas encontrados:</h3>"; ⚠️
 alertas.forEach(a => {
 resultado.innerHTML += "<p>" + a + "</p>";
 });
 }
}