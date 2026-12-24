/* =========================================================
   Alice Ganesan — Content & product data
   Source: client brief (website-ref&content.pdf)
   In production this file is replaced by Shopify / CMS data.
   ========================================================= */
window.AG = window.AG || {};

/* ---------- Botanical dye library (powers Dye Lab + cross-sell) ---------- */
AG.dyes = {
  indigo:      { name:'Indigo',        ta:'அவுரி',     latin:'Indigofera tinctoria',     part:'Fermented leaves (vat dye)', colors:{ none:'#3A5784', alum:'#2E4A78', iron:'#26324A' }, note:'Indigo is a vat dye – it bonds without a mordant. Iron only deepens it towards navy-black.' },
  madder:      { name:'Madder',        ta:'மஞ்சிட்டி',  latin:'Rubia cordifolia',         part:'Roots',            colors:{ none:'#D08A72', alum:'#B23E2C', iron:'#6E3B39' }, note:'One of the earliest recorded textile dyes – terracotta to crimson with alum, plum-brown with iron.' },
  lac:         { name:'Lac',           ta:'அரக்கு',    latin:'Kerria lacca',             part:'Natural resin',    colors:{ none:'#C97A98', alum:'#A12A57', iron:'#5E3A50' }, note:'Berry, magenta and dusty-rose tones – the colour of our Arakku shirt and Tira dress.' },
  marigold:    { name:'Marigold',      ta:'செண்டுமல்லி', latin:'Tagetes erecta',          part:'Flowers (temple & market waste)', colors:{ none:'#EBCB6A', alum:'#E2A52C', iron:'#7B7442' }, note:'Golden yellows from flowers rescued from local markets – the haldi glow of our Vetchi gown.' },
  sappan:      { name:'Sappan Wood',   ta:'பதிமுகம்',   latin:'Caesalpinia sappan',       part:'Heartwood',        colors:{ none:'#DE9294', alum:'#B5303F', iron:'#5B2F45' }, note:'Its colourant, brazilin, gives soft pink to deep burgundy depending on the mordant.' },
  cutch:       { name:'Cutch',         ta:'காசுக்கட்டி', latin:'Acacia catechu',     part:'Heartwood',        colors:{ none:'#BE9A78', alum:'#9B6642', iron:'#5A4637' }, note:'Rich in tannins – warm browns, tans and earthy beige.' },
  pomegranate: { name:'Pomegranate Rind', ta:'மாதுளை',  latin:'Punica granatum',          part:'Dried fruit rind', colors:{ none:'#E4D08C', alum:'#D2A93E', iron:'#6E6A49' }, note:'Golden mustard with alum, muted olive with iron – the sunshine of our Veyil top.' },
  myrobalan:   { name:'Myrobalan',     ta:'கடுக்காய்',  latin:'Terminalia chebula',       part:'Dried fruit',      colors:{ none:'#EADDAE', alum:'#E0C66E', iron:'#5F5E53' }, note:'A tannin-rich mordant and dye – cream and soft yellow, charcoal grey with iron.' },
  wedelia:     { name:'Wedelia',       ta:'மஞ்சள் கரிசலாங்கண்ணி', latin:'Wedelia chinensis', part:'Leaves',      colors:{ none:'#9DB59A', alum:'#4E8778', iron:'#3A4F47' }, note:'A traditional botanical that gives refreshing teal-greens – our Kari shirt and Elai dress.' },
  butterflypea:{ name:'Butterfly Pea', ta:'சங்குப்பூ',  latin:'Clitoria ternatea',        part:'Flowers',          colors:{ none:'#93AADB', alum:'#5E7EC4', iron:'#4A4F6E' }, note:'Soft sky blues – the sea-inspired Kadal dress.' },
  karungali:   { name:'Karungali Bark',ta:'கருங்காலி',  latin:'Traditional Tamil bark dye', part:'Bark',             colors:{ none:'#A39D7C', alum:'#6E7651', iron:'#3E4536' }, note:'Earthy, grounded greens – our Kaar peplum top.' },
  vembalam:    { name:'Vembalam Pattai', ta:'வேம்பாளம் பட்டை', latin:'Ventilago maderaspatana', part:'Root bark', colors:{ none:'#C49084', alum:'#93504E', iron:'#4E3B3D' }, note:'A Tamil Nadu bark dye with deep rose-brown tones – used for the Erukkam organza saree.' },
  palash:      { name:'Palash',        ta:'புரசு',      latin:'Butea monosperma',         part:'Flowers – "flame of the forest"', colors:{ none:'#EDC874', alum:'#E3952C', iron:'#7D6A3B' }, note:'Flame-of-the-forest flowers give sunlit yellows and oranges – the Aavaram bridal set.' },
  annatto:     { name:'Annatto',       ta:'சாப்பிரா',   latin:'Bixa orellana',            part:'Seeds',            colors:{ none:'#F0B677', alum:'#E2802F', iron:'#8A5B3B' }, note:'Warm apricot and orange – combined with Tecoma flower for the Karuvilai silk saree.' }
};

/* Sequence used by the 3D hero cloth */
AG.heroSequence = [
  { key:'raw',          name:'Raw organic cotton', latin:'Gossypium arboreum · rain-fed', color:'#EAE0CC' },
  { key:'indigo',       name:'Indigo',             latin:'Indigofera tinctoria',          color:'#2F4670' },
  { key:'madder',       name:'Madder',             latin:'Rubia cordifolia',              color:'#A9412E' },
  { key:'marigold',     name:'Marigold',           latin:'Tagetes erecta',                color:'#DFA233' },
  { key:'wedelia',      name:'Wedelia',            latin:'Wedelia chinensis',             color:'#3F7A6E' },
  { key:'lac',          name:'Lac',                latin:'Kerria lacca',                  color:'#9A2F5C' },
  { key:'pomegranate',  name:'Pomegranate rind',   latin:'Punica granatum',               color:'#C9A03F' },
  { key:'butterflypea', name:'Butterfly pea',      latin:'Clitoria ternatea',             color:'#5B78B8' },
  { key:'karungali',    name:'Karungali bark',     latin:'Traditional Tamil bark dye',    color:'#59603F' }
];

/* ---------- Shared policy copy ---------- */
AG.care = [
  ['Gentle Wash','Use a mild, pH-neutral detergent diluted in water.'],
  ['Avoid Soaking','Gently dip the garment instead of soaking to minimise colour bleeding.'],
  ['Dry in Shade','Keep away from direct sunlight to prevent fading.'],
  ['Wash Separately','Wash bright and dark colours separately.'],
  ['Turn Inside Out','Always turn garments inside out before washing.'],
  ['Avoid Chemicals','Do not use bleach or harsh detergents.']
];
AG.shipping = {
  regular:'All our pieces are made to order, crafted with care and attention to detail. Ready-to-wear & regular orders: please allow 10–15 business days for production and delivery.',
  bridal:'As each bridal creation involves intricate craftsmanship and detailed handwork, please allow 45+ business days for the piece to be made before dispatch. We appreciate your patience as our artisans carefully create each piece especially for you.'
};
AG.returns = [
  ['Made-to-Order Policy','As all our pieces are thoughtfully made to order, we do not accept returns or offer refunds once an order has been placed.'],
  ['Damaged or Incorrect Items','If you receive an incorrect item or a product with a genuine manufacturing or quality defect, we will offer an exchange or re-fulfil the order, subject to verification.'],
  ['Exchange Eligibility','The item must be unused, unworn, unwashed, and returned in its original condition and packaging.'],
  ['Final Sale','Items purchased at a discounted or promotional price are final sale and not eligible for return or exchange.']
];
AG.email = 'aliceganesanofficial@gmail.com';

/* ---------- Bridalwear ---------- */
AG.bridal = [
  { id:'vetchi', en:'Vetchi', ta:'வெட்சி', price:90000, img:'assets/img/vetchi.jpg', kind:'Bridal gown · Haldi', dyes:['marigold'], accent:'#E3A83B',
    story:'Inspired by the native Vetchi flower of Tamil Nadu, this bridal gown is handcrafted in pure Chanderi silk, dyed with marigold, and features intricate zardozi embroidery. Designed for haldi ceremonies, it is made to move with you through your special day, embodying grace, sophistication, and elegance.',
    details:[['Material','Handwoven Chanderi fabric, 60% silk, 40% cotton'],['Dyeing','Naturally dyed using marigold flowers'],['Embroidery','Handcrafted Aari embroidery using naturally dyed embroidery threads'],['Size','Made to measure']] },
  { id:'palash', en:'Palash', ta:'பலாசம்', price:80000, img:'assets/img/palash.jpg', kind:'Blazer & pant set · Cocktail / Engagement', dyes:['madder'], accent:'#C4552F',
    story:'This blazer and pant set draws from the vivid energy of the Palash flower, often called the flame of the forest. Hand-painted using natural dyes, it bridges traditional craftsmanship and a modern silhouette – reframing formal tailoring as elevated occasion wear.',
    details:[['Material','Handwoven Chanderi fabric, 60% silk, 40% cotton'],['Craft','Hand-painted using madder'],['Embroidery','Handcrafted Aari embroidery'],['Size','Made to measure']] },
  { id:'maramalli', en:'Maramalli', ta:'மரமல்லி', price:140000, img:'assets/img/maramalli.jpg', kind:'Bridal lehenga set', dyes:['madder'], accent:'#9E3524',
    story:'This traditional bridal lehenga set is naturally dyed using madder, one of the earliest recorded textile dyes in the world, revered for its deep terracotta and crimson tones.',
    details:[['Material','Handwoven Arani Mulberry silk'],['Craft','Naturally dyed using madder'],['Embroidery','Handcrafted Aari embroidery using naturally dyed embroidery threads'],['Size','Made to measure']] },
  { id:'erukkam', en:'Erukkam', ta:'எருக்கம்', price:80000, img:'assets/img/erukkam.jpg', kind:'Organza silk saree', dyes:['vembalam'], accent:'#93504E',
    story:'An organza silk saree naturally dyed using Vembalam pattai, inspired by the delicate form and quiet beauty of the Erukkam plant. Subtle botanical embroidery adds texture and character to the sheer, lightweight weave.',
    details:[['Material','100% silk organza'],['Dyeing','Naturally dyed using Vembalam pattai'],['Embroidery','Handcrafted Aari embroidery'],['Size','Made to measure']] },
  { id:'aavaram', en:'Aavaram', ta:'ஆவாரம்', price:120000, img:'assets/img/aavaram.jpg', kind:'Skirt, blouse & dhavani', dyes:['palash'], accent:'#E3952C',
    story:'A three-piece bridal set featuring a silk organza skirt, blouse, and dhavani, naturally dyed using Palash. Motifs inspired by the delicate Avaram plant are translated through intricate embroidery – a contemporary interpretation of traditional bridal dressing.',
    details:[['Material','100% silk organza'],['Craft','Naturally dyed using Palash'],['Embroidery','Handcrafted Aari embroidery using naturally dyed embroidery threads'],['Size','Made to measure']] },
  { id:'karuvilai', en:'Karuvilai', ta:'கருவிளை', price:50000, img:'assets/img/karuvilai.jpg', kind:'Mulberry silk saree', dyes:['annatto'], accent:'#C9822F',
    story:'An exquisite mulberry silk saree woven in Arani, with yarn dyed using natural extracts of annatto and Tecoma flower. Inspired by the delicate Blue Pea flower, its botanical motifs are translated into intricate detailing across the silk.',
    details:[['Material','Handwoven Arani Mulberry silk'],['Craft','Naturally dyed using annatto and Tecoma flower'],['Size','Made to measure']] }
];

/* ---------- Casual wear ---------- */
AG.casual = [
  { id:'kattam', en:'Kattam', ta:'கட்டம்', type:'Shirt', price:2800, img:'assets/img/kattam.jpg', dyes:['indigo'], accent:'#2F4670',
    story:'A cotton shirt with a distinctive checked patchwork detail on the front, classic spread collar, short sleeves, button-down front and functional chest pocket. Relaxed and lightweight – a comfortable choice for everyday wear.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using indigo'],['Craft','Patchwork'],['Buttons','Coconut shell buttons']] },
  { id:'kari', en:'Kari', ta:'காரி', type:'Shirt', price:2000, img:'assets/img/kari.jpg', dyes:['wedelia'], accent:'#3F7A6E',
    story:'A handwoven shirt naturally dyed using Wedelia, a traditional botanical dye. The refreshing teal-green shade is paired with a clean, relaxed silhouette, classic collar and chest pocket.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using Wedelia'],['Buttons','Coconut shell buttons']] },
  { id:'arakku', en:'Arakku', ta:'அரக்கு', type:'Shirt', price:1800, img:'assets/img/arakku.jpg', dyes:['lac'], accent:'#9A2F5C',
    story:'A handwoven shirt in 100% organic cotton, naturally dyed using lac. A rich berry-magenta hue, relaxed silhouette, open collar and natural buttons create a refined yet effortless look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using lac'],['Buttons','Coconut shell buttons']] },
  { id:'kaar', en:'Kaar', ta:'கார்', type:'Top', price:1500, img:'assets/img/kaar.jpg', dyes:['karungali'], accent:'#59603F',
    story:'A handwoven top naturally dyed using Karungali bark. The earthy green tone, sleeveless silhouette and delicate gathered peplum detailing create a refined yet effortless look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using Karungali bark']] },
  { id:'tira', en:'Tira', ta:'திரா', type:'Dress', price:3200, img:'assets/img/tira.jpg', dyes:['lac'], accent:'#C27C8E',
    story:'A handwoven dress naturally dyed using lac. The soft dusty-rose hue, relaxed silhouette, gathered waist and delicate button detailing create a graceful yet effortless look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using lac'],['Buttons','Coconut shell buttons']] },
  { id:'kadal', en:'Kadal', ta:'கடல்', type:'Dress', price:3200, img:'assets/img/kadal.jpg', dyes:['butterflypea'], accent:'#5B78B8',
    story:'A shirt-dress naturally dyed using Clitoria ternatea (butterfly pea) flowers. The soft blue hue, relaxed silhouette, full sleeves and natural buttons create a comfortable yet refined everyday look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using Clitoria ternatea'],['Buttons','Coconut shell buttons']] },
  { id:'vaagai', en:'Vaagai', ta:'வாகை', type:'Shirt', price:1800, img:'assets/img/vaagai.jpg', dyes:['madder'], accent:'#D8C7AE',
    story:'A handwoven shirt with a soft natural tone and a lightweight, textured weave. The relaxed silhouette, open collar, short sleeves and natural buttons create a minimal yet refined everyday look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using madder'],['Buttons','Coconut shell buttons']] },
  { id:'elai', en:'Elai', ta:'இலை', type:'Dress', price:3200, img:'assets/img/elai.jpg', dyes:['wedelia'], accent:'#4E8778',
    story:'A handwoven shirt-dress naturally dyed using Wedelia. The soft teal-green hue, relaxed silhouette, full sleeves and natural buttons create a comfortable yet refined everyday look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using Wedelia'],['Buttons','Coconut shell buttons']] },
  { id:'ela', en:'Ela', ta:'இலா', type:'Shirt', price:1800, img:'assets/img/ela.jpg', dyes:['madder'], accent:'#D9A196',
    story:'A handwoven top naturally dyed using madder. The soft blush-pink hue, relaxed cropped silhouette, open collar, short sleeves and natural buttons create a refined yet effortless everyday look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using madder'],['Buttons','Coconut shell buttons']] },
  { id:'veyil', en:'Veyil', ta:'வெயில்', type:'Top', price:1200, img:'assets/img/veyil.jpg', dyes:['pomegranate'], accent:'#C9A03F',
    story:'A handwoven top naturally dyed using pomegranate rind. The warm mustard-yellow hue, clean sleeveless silhouette and rounded neckline create a simple, versatile look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using pomegranate rind']] },
  { id:'pavalam', en:'Pavalam', ta:'பவளம்', type:'Shirt', price:1800, img:'assets/img/pavalam.jpg', dyes:['madder'], accent:'#D99A8A',
    story:'A handwoven shirt naturally dyed using madder. The soft blush-pink hue, relaxed cropped silhouette, open collar and natural buttons create a refined yet effortless everyday look.',
    details:[['Material','100% Desi organic cotton'],['Dyeing','Naturally dyed using madder'],['Buttons','Coconut shell buttons']] }
];

/* ---------- Dye store ---------- */
AG.store = [
  { id:'myrobalan',   name:'Myrobalan',        latin:'Terminalia chebula', price:150, unit:'100 g', tones:['#EADDAE','#E0C66E','#B9A262','#5F5E53'],
    desc:'A deciduous tree valued for its rich natural tannin. The dried fruit is a natural mordant and dyeing agent that improves the depth, richness and durability of naturally dyed textiles – warm beige, cream, yellow and earthy tones.' },
  { id:'cutch',       name:'Cutch',            latin:'Acacia catechu', price:150, unit:'100 g', tones:['#D6BC9C','#BE9A78','#9B6642','#5A4637'],
    desc:'Derived from the heartwood of the Acacia catechu tree. Rich in tannins, it produces warm browns, beige, tan and earthy tones, and doubles as a natural mordant.' },
  { id:'pomegranate', name:'Pomegranate Rind', latin:'Punica granatum', price:150, unit:'100 g', tones:['#EADB9E','#D2A93E','#A89A55','#6E6A49'],
    desc:'The dried outer peel, valued for its tannin content. Soft yellow and golden tones to beige and muted olive – used alone or layered with other botanicals.' },
  { id:'sappan',      name:'Sappan Wood',      latin:'Caesalpinia sappan', price:150, unit:'100 g', tones:['#EDB8B6','#DE9294','#B5303F','#5B2F45'],
    desc:'A heartwood rich in the red colourant brazilin. Extracted in water to give soft pink and rose to deep red and burgundy.' },
  { id:'gallnut',     name:'Gallnut',          latin:'Quercus infectoria galls', price:150, unit:'100 g', tones:['#EFE6D2','#D9CBB0','#9C958A','#7A5E46'],
    desc:'Formed on oak branches and exceptionally rich in tannins. Primarily a mordant that enhances colour depth and fastness; also gives cream, beige, grey and warm brown.' },
  { id:'alum',        name:'Alum',             latin:'Potassium alum', price:150, unit:'100 g', tones:['#FFFFFF','#F3F0EA','#E7E2D8','#D9D3C7'],
    desc:'A naturally occurring mineral mordant that helps natural dyes bond with fibres, enhancing brightness, depth and colour fastness – clear, vibrant shades.' }
];

/* ---------- Workshops ---------- */
AG.workshops = [
  { id:'w-basic-dye', mode:'online', title:'Basic Natural Dyeing', price:2000, duration:'2 hours', level:'Beginner', format:'Interactive session + live demonstration', focus:'Natural dyes, mordants & cotton dyeing',
    intro:'Discover the art and science of transforming natural materials into beautiful, sustainable colours. A practical introduction for beginners, students, designers and the simply curious.',
    learn:[['Introduction to natural dyes','Origins and history – from traditional practice to contemporary sustainable fashion.'],['Understanding the dyeing process','Preparing dye baths and fibres, extracting colour, achieving different shades.'],['Introduction to mordants','How mordants help natural colours bond with fibres and affect fastness.'],['Live dyeing demonstration','Step-by-step dyeing of cotton, from dye bath to finishing.']],
    who:'Textile enthusiasts, designers, students, artists, makers and fashion professionals. No prior experience required.' },
  { id:'w-adv-dye', mode:'online', title:'Advanced Natural Dyeing', price:4000, duration:'4 hours', level:'Advanced', format:'Technical instruction + demonstrations + practical guidance', focus:'Cotton, linen, silk, mordants, colour consistency & shifting',
    intro:'Go deeper into fibres, mordants, colour development and technique – for participants who already know the basics.',
    learn:[['Working with different fibres','How cotton, linen and silk respond to natural dyes.'],['Mordants & their effects','How mordant selection influences intensity, tone and fastness.'],['Achieving colour consistency','Preparation, concentration, temperature, pH and timing for repeatable shades.'],['Colour shifting techniques','Transform one natural dye into a range of nuanced shades.']],
    who:'Textile designers, natural dyers, artists and experienced enthusiasts with foundational knowledge.' },
  { id:'w-basic-eco', mode:'online', title:'Basic Eco-Printing', price:2000, duration:'2 hours', level:'Beginner', format:'Demonstration + guided practical session', focus:'Cotton, botanicals, rolling & steaming',
    intro:'Create botanical impressions on fabric using leaves, flowers and plant materials – with no added synthetic dyes.',
    learn:[['Introduction to eco-printing','How plant pigments and tannins interact with fabric.'],['Fabric preparation','Essential steps for better botanical transfers on cotton.'],['Selecting & arranging botanicals','How shape, pigment, tannin and placement shape the print.'],['Steaming & rolling','Bundling, rolling and steaming to reveal the imprint.']],
    who:'Anyone curious about botanical printing. No prior experience required.' },
  { id:'w-adv-eco', mode:'online', title:'Advanced Eco-Printing', price:4000, duration:'4 hours', level:'Advanced', format:'Demonstration + guided practical session', focus:'Natural dyeing, multiple fabrics, layering & finishing',
    intro:'Combine eco-printing with natural dyeing to create layered, expressive and richly coloured textiles.',
    learn:[['Combining eco-printing & natural dyeing','Richer backgrounds, stronger contrasts, complex surfaces.'],['Experimenting with different fabrics','How fibre type and preparation influence the print.'],['Layering techniques','Depth, dimension and colour variation in a single textile.'],['Fixing & finishing','Preserve the character and colour of your prints.']],
    who:'Experienced eco-printers, textile designers, natural dyers and makers.' },
  { id:'w-oneday-online', mode:'online', title:'Advanced Natural Dyeing & Eco-Printing', price:6000, duration:'One full day', level:'Advanced', format:'Do-along + hands-on practice + one-on-one guidance', focus:'Dyeing, eco-printing, mordants, colour shifting & layering', kit:true,
    intro:'An intensive do-along day from 9:00 AM with a DIY Natural Dyeing & Eco-Printing Kit (mordants, natural dyes and colour shifters) delivered to you.',
    learn:[['Advanced dyeing & eco-printing','Combine both for layered, complex textiles.'],['Colour development & shifting','Mordants, dyes and shifters to modify shades.'],['Layering & experimentation','Build depth across stages of the process.'],['Personalised guidance','Direct one-on-one help with technique and troubleshooting.']],
    who:'Makers ready to build a professional-level independent practice.' },
  { id:'s-adv-dye', mode:'studio', title:'Advanced Natural Dyeing', price:5000, duration:'1 full day', level:'Advanced', format:'Technical instruction + demonstration + hands-on', focus:'Dyes, mordants, fibres & colour shifting',
    intro:'A one-day immersive, hands-on studio workshop working directly with dyes, mordants, fibres and colour-shifting techniques.',
    learn:[['Understanding natural dyes','Colour sources, properties and extraction.'],['Fibre preparation','Cotton, silk, linen and more for consistent absorption.'],['Advanced mordanting','Shade, depth and colour fastness.'],['Dye bath & colour development','Control concentration, temperature, pH and timing.'],['Colour shifting & consistency','Variations from one dye source – and how to repeat them.'],['Hands-on dyeing practice','Prepare, dye, modify and finish your own samples.']],
    who:'Practitioners wanting individual attention and practical troubleshooting.' },
  { id:'s-adv-eco', mode:'studio', title:'Advanced Eco-Printing', price:5000, duration:'1 full day', level:'Advanced', format:'Technical instruction + demonstration + hands-on', focus:'Botanicals, composition, bundling & steaming',
    intro:'Botanical colour extraction, composition, layering, mordanting and advanced printing – with natural fabrics, leaves and flowers in the studio.',
    learn:[['Understanding eco-printing','How pigments and tannins interact with fibres.'],['Fabric preparation & mordanting','Stronger, clearer, longer-lasting prints.'],['Botanical selection','Choosing leaves, flowers and bark for printing potential.'],['Composition & placement','Symmetry, layering, spacing and pattern.'],['Advanced bundling & steaming','Professional techniques for controlled detail.'],['Fixing & finishing','Develop, fix, wash and finish your textiles.']],
    who:'Makers who want to develop intentional, sophisticated eco-printed textiles.' },
  { id:'s-two-day', mode:'studio', title:'Advanced Natural Dyeing & Eco-Printing', price:8000, duration:'2 full days', level:'Advanced', format:'Technical instruction + demonstrations + hands-on', focus:'Day 1 dyeing · Day 2 eco-printing',
    intro:'A two-day immersive course: Day 1 advanced natural dyeing, Day 2 advanced eco-printing – then combine both into distinctive layered textile surfaces.',
    learn:[['Day 1 · Natural dyes & fibres','Sources, extraction, fibre preparation and mordanting.'],['Day 1 · Colour development','Dye baths, shifting and consistency, hands-on.'],['Day 2 · Botanical selection & composition','Placement, repetition, overlap and layering.'],['Day 2 · Bundling & steaming','Controlled botanical prints.'],['Combining both techniques','Naturally dyed backgrounds with botanical prints.'],['Fixing & finishing','Preserve the character of every impression.']],
    who:'Those building a professional practice in botanical colour.' }
];

/* ---------- Material library ---------- */
AG.materials = [
  { t:'Organic Desi Cotton', k:'01', icon:'cotton', d:'Grown with just rainwater and no synthetic chemicals, our organic cotton is carbon-neutral and supports farmers with a sustainable livelihood – a crop that nourishes the planet as much as the people who cultivate it.' },
  { t:'Hand Spun', k:'02', icon:'spin', d:'For centuries, fibres have been carefully twisted into yarn using simple, traditional tools – preserving a rich heritage of craftsmanship in every thread.' },
  { t:'Hand Woven', k:'03', icon:'loom', d:'Crafted with precision on a handloom, each fabric is woven by skilled artisans – creating unique, textured textiles that celebrate the artistry of weaving.' },
  { t:'Seedable Price Tags', k:'04', icon:'seed', d:'Printed with natural inks. Once removed, plant the tag in soil and it grows into a vibrant plant – turning waste into something beautiful.' },
  { t:'Waste Management', k:'05', icon:'loop', d:'Every scrap is repurposed. Leftover fabric becomes button pouches, wash-care labels and textile art.' }
];

AG.icons={cotton:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-6M7 15c-2.5 0-4-1.700-4-3.800 0-2 1.500-3.400 3.500-3.500C6.500 5 9 3 12 3s5.500 2 5.500 4.700c2 .1 3.500 1.500 3.500 3.500 0 2.100-1.500 3.800-4 3.800-2 0-3.500-1-5-2.500-1.500 1.500-3 2.500-5 2.500Z"/></svg>',spin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M7 8h10l-2 9H9zM8 11l8 2M8.500 14l7 1.500"/></svg>',loom:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3zM8 3v18M12 3v18M16 3v18M3 9h18M3 15h18"/></svg>',seed:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-9M12 12C12 8 9 5 4 5c0 4 3 7 8 7ZM12 14c0-4 3-7 8-7 0 4-3 7-8 7ZM6 21h12"/></svg>',loop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5"/></svg>'};
