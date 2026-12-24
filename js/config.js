/* ====== EDIT THIS FILE TO MATCH YOUR LOCAL FILES ======
   Each frame set tries several folder names / file names / extensions automatically.
   If nothing is found, the page shows a "Choose frames folder" button so you can pick the folder by hand. */
const EZ='ezgif-frame-{n3}.{ext}';
const PAT=[EZ,'f_{n4}.{ext}','frame_{n4}.{ext}','frame_{n3}.{ext}'];
window.CONFIG={
  /* DYE STUDIO: one film per main colour. Put them in assets/dye/. .webm or .mp4 both work. */
  dyeFilms:(()=>{
    const M={madder:['dye_madder','red'],indigo:['dye_indigo','blue'],wedelia:['dye_wedelia','green'],marigold:['dye_marigold','yellow'],lac:['dye_lac','pink'],cutch:['dye_cutch','brown'],
      annatto:['dye_annatto'],butterflypea:['dye_butterfly_pea'],karungali:['dye_karungali_bark'],myrobalan:['dye_myrobalan'],palash:['dye_palash'],pomegranate:['dye_pomegranate_rind'],sappan:['dye_sappan_wood'],vembalam:['dye_vembalam_pattai']};
    return Object.fromEntries(Object.entries(M).map(([k,names])=>[k,names.flatMap(n=>['assets/dye/','assets/video/','assets/'].flatMap(d=>['.webm','.mp4'].map(e=>d+n+e)))]));
  })(),
  dyeVideo:['assets/dye/dye_base.webm','assets/dye/dye_base.mp4','assets/dye/dye.mp4','assets/video/dye.mp4'],
  /* LANDING HERO: frames ezgif-frame-001 ... ezgif-frame-300 in frames/hero/.  hero.mp4 is only a fallback. */
  hero :{dirs:['frames/hero','frames/hero4k','frames/hero_frames','assets/hero'],dir:'frames/hero',n:300,patterns:[EZ,...PAT.slice(1)],pattern:EZ,ext:'auto',
         seconds:10,       /* total play time of the 300 frames (30 frames per second). Raise to slow down, lower to speed up */
         copyLast:1.8,       /* video fallback only */
         video:['assets/video/hero.mp4','assets/video/Hero.mp4','assets/video/Video Project 8.mp4','assets/hero.mp4','hero.mp4'],rate:1},
  /* STORY: frames ezgif-frame-001 ... ezgif-frame-288 in frames/story4k/ */
  story:{dirs:['frames/story4k','frames/story','frames/story_frames'],dir:'frames/story4k',n:288,patterns:[EZ,'f_{n4}.{ext}',...PAT.slice(2)],pattern:EZ,ext:'auto'},
  /* COTTON: frames ezgif-frame-001 ... ezgif-frame-207 in frames/cotton4k/ */
  cotton:{dirs:['frames/cotton4k','frames/cotton','frames/cotton_frames','assets/cotton'],dir:'frames/cotton4k',n:207,patterns:PAT,pattern:EZ,ext:'auto'},
  /* DYE PROCESS: frames ezgif-frame-001 ... ezgif-frame-144 in frames/dye/ */
  dye  :{dirs:['frames/dye','frames/dye4k'],dir:'frames/dye',n:144,patterns:PAT,pattern:EZ,ext:'auto'}
};
