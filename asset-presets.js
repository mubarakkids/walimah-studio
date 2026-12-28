window.WalimahAssetPresets = (() => {
  const escapeSvg = value => String(value).replace(/&/g, "&amp;");

  function svgFrame({ name, primary, secondary, pattern }) {
    const motifs = {
      classic: '<path d="M130 160Q70 220 130 280M870 160Q930 220 870 280M130 1290Q70 1230 130 1170M870 1290Q930 1230 870 1170" fill="none" stroke="{{p}}" stroke-width="18"/>',
      arch: '<path d="M500 70C290 70 170 240 170 420V1030C170 1210 290 1380 500 1380C710 1380 830 1210 830 1030V420C830 240 710 70 500 70Z" fill="none" stroke="{{p}}" stroke-width="28"/><path d="M500 110C320 110 210 260 210 430V1020C210 1190 320 1340 500 1340" fill="none" stroke="{{s}}" stroke-width="8"/>',
      vines: '<path d="M110 180C300 260 180 390 300 520C420 650 300 780 420 910C540 1040 420 1170 540 1300M890 180C700 260 820 390 700 520C580 650 700 780 580 910C460 1040 580 1170 460 1300" fill="none" stroke="{{p}}" stroke-width="14"/><g fill="{{s}}"><circle cx="300" cy="520" r="18"/><circle cx="700" cy="520" r="18"/><circle cx="420" cy="910" r="18"/><circle cx="580" cy="910" r="18"/></g>',
      corners: '<path d="M100 100H420M100 100V420M900 100H580M900 100V420M100 1350H420M100 1350V1030M900 1350H580M900 1350V1030" fill="none" stroke="{{p}}" stroke-width="24"/>',
      royal: '<path d="M160 140H840V1310H160Z" fill="none" stroke="{{p}}" stroke-width="26"/><path d="M200 180H800V1270H200Z" fill="none" stroke="{{s}}" stroke-width="8"/><circle cx="500" cy="140" r="45" fill="{{p}}"/><circle cx="500" cy="1310" r="45" fill="{{p}}"/>',
      garden: '<g fill="{{s}}" opacity=".9"><circle cx="180" cy="220" r="55"/><circle cx="820" cy="220" r="55"/><circle cx="180" cy="1230" r="55"/><circle cx="820" cy="1230" r="55"/></g><path d="M100 150Q500 300 900 150M100 1300Q500 1150 900 1300" fill="none" stroke="{{p}}" stroke-width="18"/>',
      deco: '<path d="M160 160H840V1290H160ZM220 220H780V1230H220" fill="none" stroke="{{p}}" stroke-width="18"/><path d="M500 220L560 340L500 460L440 340ZM500 990L560 1110L500 1230L440 1110Z" fill="{{s}}"/>',
      soft: '<rect x="120" y="120" width="760" height="1210" rx="220" fill="none" stroke="{{p}}" stroke-width="12"/><rect x="155" y="155" width="690" height="1140" rx="190" fill="none" stroke="{{s}}" stroke-width="5"/>',
      heritage: '<path d="M100 160L500 70L900 160L840 1290L500 1380L160 1290Z" fill="none" stroke="{{p}}" stroke-width="22"/><path d="M160 260H840M160 1190H840" fill="none" stroke="{{s}}" stroke-width="12" stroke-dasharray="18 16"/>',
      minimalist: '<path d="M180 180H820M180 1270H820" fill="none" stroke="{{p}}" stroke-width="10"/><circle cx="500" cy="180" r="12" fill="{{s}}"/><circle cx="500" cy="1270" r="12" fill="{{s}}"/>'
    }[pattern] || "";

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1450"><rect width="1000" height="1450" fill="none"/>${motifs.replaceAll("{{p}}", primary).replaceAll("{{s}}", secondary)}<title>${escapeSvg(name)}</title></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function svgBackground({ name, from, to, accent, pattern }) {
    const patterns = {
      watercolor: '<circle cx="180" cy="250" r="220" fill="#fff" opacity=".18"/><circle cx="820" cy="1180" r="260" fill="{{accent}}" opacity=".12"/>',
      floral: '<g fill="{{accent}}" opacity=".22"><circle cx="140" cy="210" r="70"/><circle cx="860" cy="1240" r="90"/></g><g fill="#fff" opacity=".35"><circle cx="210" cy="260" r="38"/><circle cx="790" cy="1190" r="48"/></g>',
      leaves: '<g fill="{{accent}}" opacity=".22"><path d="M120 160Q260 230 180 360Q80 300 120 160ZM880 1290Q740 1220 820 1090Q920 1150 880 1290Z"/></g>',
      sunset: '<circle cx="500" cy="380" r="220" fill="{{accent}}" opacity=".15"/><path d="M0 1080Q500 880 1000 1080V1450H0Z" fill="#fff" opacity=".10"/>',
      paper: '<rect width="1000" height="1450" fill="#fff" opacity=".08"/><path d="M0 0L1000 1450M1000 0L0 1450" stroke="#fff" stroke-width="3" opacity=".05"/>',
      night: '<g fill="#fff" opacity=".28"><circle cx="150" cy="150" r="5"/><circle cx="780" cy="260" r="7"/><circle cx="420" cy="540" r="4"/><circle cx="860" cy="980" r="6"/><circle cx="250" cy="1180" r="5"/></g>',
      minimal: '<rect x="120" y="120" width="760" height="1210" rx="40" fill="none" stroke="#fff" stroke-width="4" opacity=".18"/>',
      vintage: '<rect x="70" y="70" width="860" height="1310" fill="none" stroke="{{accent}}" stroke-width="12" opacity=".24"/><circle cx="500" cy="725" r="260" fill="#fff" opacity=".06"/>',
      heritage: '<path d="M0 260L500 100L1000 260M0 1190L500 1350L1000 1190" fill="none" stroke="{{accent}}" stroke-width="18" opacity=".18"/>',
      botanical: '<g fill="{{accent}}" opacity=".16"><ellipse cx="180" cy="220" rx="90" ry="180" transform="rotate(-35 180 220)"/><ellipse cx="820" cy="1230" rx="90" ry="180" transform="rotate(-35 820 1230)"/></g>'
    }[pattern] || "";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1450"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1000" height="1450" fill="url(#bg)"/>${patterns.replaceAll("{{accent}}", accent)}<title>${escapeSvg(name)}</title></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const frames = [
    ["gold-classic","Gold Classic","#d2b66f","#fff4cf","classic"],
    ["arch-ornament","Arch Ornamental","#b79c65","#f7eed5","arch"],
    ["vine-scroll","Vine Scroll","#91a67d","#dbe6d4","vines"],
    ["corner-frame","Corner Elegance","#b0a78c","#e3dcca","corners"],
    ["royal-gold","Royal Gold","#d7b45b","#70501b","royal"],
    ["garden-frame","Garden Frame","#91a58a","#d8e3cf","garden"],
    ["art-deco-frame","Art Deco","#d2b66f","#18304a","deco"],
    ["soft-oval","Soft Oval","#b2bda7","#edf2e8","soft"],
    ["heritage-frame","Heritage","#b88350","#ead7bd","heritage"],
    ["minimal-line","Minimal Line","#7d8778","#dde1da","minimalist"]
  ].map(([value,label,primary,secondary,pattern]) => ({ value,label,url:svgFrame({ name:label,primary,secondary,pattern }) }));

  const backgrounds = [
    ["warm-sage","Warm Sage","#f3ede2","#b8c5ad","#9aaa91","watercolor"],
    ["rose-watercolor","Rose Watercolor","#fff8f4","#e7c8c5","#c39795","watercolor"],
    ["floral-mint","Floral Mint","#eef5ef","#b9cdbd","#7f9c80","floral"],
    ["forest-leaves","Forest Leaves","#eaf0df","#91aa81","#5d7557","leaves"],
    ["gold-sunset","Gold Sunset","#fff7e8","#dfc79c","#c69b52","sunset"],
    ["soft-paper","Soft Paper","#fbf8f0","#ded8c6","#b4a37d","paper"],
    ["midnight-blue","Midnight Blue","#193653","#73899e","#d4b66f","night"],
    ["minimal-white","Minimal White","#ffffff","#edf0ec","#aeb5aa","minimal"],
    ["vintage-parchment","Vintage Parchment","#efe6cf","#cbbd98","#9d8355","vintage"],
    ["heritage-emerald","Heritage Emerald","#18372f","#6e8a75","#d1b36d","heritage"]
  ].map(([value,label,from,to,accent,pattern]) => ({ value,label,url:svgBackground({ name:label,from,to,accent,pattern }) }));

  const illustrations = [
    ["watercolor","Cat Air"],["botanical","Botanical / Floral"],["lineart","Line Art"],
    ["editorial","Editorial / Potret"],["vintage","Vintage / Retro"],["artdeco","Art Deco"],
    ["local","Adat / Budaya Lokal"],["minimal","Minimalis"],["celestial","Langit & Bintang"],["storybook","Storybook"]
  ].map(([value,label]) => ({ value,label }));

  return { frames, backgrounds, illustrations };
})();
