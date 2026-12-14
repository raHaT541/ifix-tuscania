// SEO injection for IFIX Tuscania (index.html is too large to push via API).
const SEO = `<meta name="robots" content="index,follow"><meta name="keywords" content="riparazione cellulari Tuscania, vendita smartphone Tuscania, riparazione tablet, riparazione PC, accessori cellulari, IFIX Tuscania"><link rel="canonical" href="https://ifixtuscania.it/"><meta property="og:type" content="website"><meta property="og:site_name" content="IFIX Tuscania"><meta property="og:title" content="IFIX Tuscania — Riparazione Cellulari e Vendita Smartphone a Tuscania"><meta property="og:description" content="Riparazione cellulari, tablet e PC e vendita smartphone a Tuscania. Via Tarquinia 101. Tel. +39 350 923 9809."><meta property="og:url" content="https://ifixtuscania.it/"><meta property="og:locale" content="it_IT"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="IFIX Tuscania — Riparazione e Vendita Cellulari"><meta name="twitter:description" content="Riparazione cellulari a Tuscania, vendita smartphone e accessori. Via Tarquinia 101, tel. +39 350 923 9809."><script type="application/ld+json">{"@context":"https://schema.org","@type":"MobilePhoneStore","name":"IFIX Tuscania","url":"https://ifixtuscania.it/","telephone":"+39 350 923 9809","email":"ifixtuscania@gmail.com","vatID":"02517060568","description":"Riparazione e vendita cellulari, tablet e PC a Tuscania.","address":{"@type":"PostalAddress","streetAddress":"Via Tarquinia N.101","addressLocality":"Tuscania","addressRegion":"VT","postalCode":"01017","addressCountry":"IT"},"geo":{"@type":"GeoCoordinates","latitude":42.418,"longitude":11.873},"areaServed":"Tuscania"}</script>`;
export async function onRequest(context) {
  const res = await context.next();
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;
  return new HTMLRewriter()
    .on("title", { element(e) { e.setInnerContent("IFIX Tuscania — Riparazione Cellulari e Vendita Smartphone a Tuscania (VT)"); } })
    .on('meta[name="description"]', { element(e) { e.setAttribute("content", "IFIX Tuscania: riparazione cellulari, tablet e PC a Tuscania, vendita smartphone e accessori originali. Via Tarquinia 101, 01017 Tuscania (VT). Tel. +39 350 923 9809. Preventivo gratuito, riparazioni in giornata."); } })
    .on("head", { element(e) { e.append(SEO, { html: true }); } })
    .transform(res);
}
