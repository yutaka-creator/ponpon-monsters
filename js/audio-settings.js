export const defaults={master:80,bgm:40,se:70,mute:false};
export const audioKey='ponpon.audio.v1';
export function normalizeAudio(v={}){const out={...defaults};for(const k of ['master','bgm','se'])if(typeof v?.[k]==='number'&&Number.isFinite(v[k]))out[k]=Math.max(0,Math.min(100,v[k]));out.mute=v?.mute===true;return out;}
let storage;try{storage=globalThis.localStorage}catch{}let settings=defaults;try{settings=normalizeAudio(JSON.parse(storage?.getItem(audioKey)))}catch{}
try{if(storage?.getItem('ponpon.sound.effects.v1')==='off'){settings={...settings,se:0};storage.setItem(audioKey,JSON.stringify(settings));storage.removeItem('ponpon.sound.effects.v1');}}catch{}
export function getAudio(){return {...settings};}
export function volume(kind){return settings.mute?0:settings.master*settings[kind]/10000;}
export function setAudio(v){settings=normalizeAudio(v);try{storage?.setItem(audioKey,JSON.stringify(settings))}catch{}if(typeof document!=='undefined')document.dispatchEvent(new Event('ponpon:audio'));}

const buses=new WeakMap();
export function audioBus(ctx,kind='se'){let entry=buses.get(ctx);if(!entry){entry={};buses.set(ctx,entry);}if(!entry[kind]){const g=ctx.createGain();g.connect(ctx.destination);const sync=()=>{g.gain.value=globalThis.document?.hidden?0:volume(kind);};sync();globalThis.document?.addEventListener('ponpon:audio',sync);globalThis.document?.addEventListener('visibilitychange',sync);entry[kind]=g;}return entry[kind];}
