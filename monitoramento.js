/* Monitoramento Clicou Web: cliques importantes no GoatCounter.
   Não guarda texto digitado, telefone, e-mail nem dado pessoal.
   Evento: clique-<site>-<tipo> */
(function () {
  "use strict";

  function limpar(valor) {
    return String(valor || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "").slice(0, 60);
  }

  function siteAtual() {
    var host = location.hostname.toLowerCase();
    if (host.indexOf("duvyx.com.br") >= 0) return "duvyx";
    if (host.indexOf("irannogueira.com.br") >= 0) return "iran-nogueira";
    var partes = location.pathname.split("/").filter(Boolean);
    if (!partes.length) return "clicou-web";
    if (partes[0] === "dona-lenha" && partes[1] === "demo") return "dona-lenha-demo";
    return limpar(partes[0]) || "clicou-web";
  }

  function tipoClique(elemento, href) {
    var alvo = String(href || "").toLowerCase();
    var texto = limpar(elemento.innerText || elemento.textContent || elemento.getAttribute("aria-label") || "");
    if (alvo.indexOf("wa.me") >= 0 || alvo.indexOf("whatsapp") >= 0) {
      return alvo.indexOf("/channel/") >= 0 ? "canal-whatsapp" : "whatsapp";
    }
    if (alvo.indexOf("instagram.com") >= 0) return "instagram";
    if (alvo.indexOf("tiktok.com") >= 0) return "tiktok";
    if (alvo.indexOf("facebook.com") >= 0) return "facebook";
    if (alvo.indexOf("youtube.com") >= 0 || alvo.indexOf("youtu.be") >= 0) return "youtube";
    if (alvo.indexOf("mercadolivre") >= 0 || alvo.indexOf("meli.la") >= 0) return "oferta-mercado-livre";
    if (alvo.indexOf("magazinevoce") >= 0 || alvo.indexOf("magazineluiza") >= 0 || alvo.indexOf("magalu") >= 0) return "oferta-magalu";
    if (alvo.indexOf("shopee") >= 0) return "oferta-shopee";
    if (alvo.indexOf("ifood") >= 0) return "ifood";
    if (alvo.indexOf("pedir.delivery") >= 0) return "cardapio-online";
    if (alvo.indexOf("spotify") >= 0) return "spotify";
    if (alvo.indexOf("deezer") >= 0) return "deezer";
    if (alvo.indexOf("google.com/maps") >= 0 || alvo.indexOf("maps.app.goo.gl") >= 0 || alvo.indexOf("goo.gl/maps") >= 0) return "rota-mapa";
    if (alvo.indexOf("tel:") === 0) return "telefone";
    if (alvo.indexOf("mailto:") === 0) return "email";
    if (/ver-oferta|oferta|comprar/.test(texto)) return "oferta";
    if (/contratar|orcamento|agendar|pedir|comecar|cadastrar|aprovar|quero/.test(texto)) return "botao-principal";
    if (/ver-site/.test(texto)) return "ver-site";
    if (elemento.tagName === "BUTTON") return "botao";
    if (alvo && alvo.indexOf(location.origin.toLowerCase()) !== 0 && /^https?:/.test(alvo)) return "link-externo";
    return "link-interno";
  }

  document.addEventListener("click", function (evento) {
    var elemento = evento.target && evento.target.closest ? evento.target.closest("a,button") : null;
    if (!elemento) return;
    var href = elemento.href || elemento.getAttribute("href") || "";
    if (elemento.tagName === "A" && (!href || href === "#" || /^javascript:/i.test(href))) return;
    if (!window.goatcounter || typeof window.goatcounter.count !== "function") return;
    var nome = "clique-" + siteAtual() + "-" + tipoClique(elemento, href);
    window.goatcounter.count({ path: nome, title: nome, event: true, no_session: true });
  }, true);
})();
