import {W,H} from './tower-physics.js?v=115407';
export const HANDLE_OFFSET=40;
export function pointerTarget(e,b,width){
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 return {x:clamp((e.clientX-b.left)*W/b.width,width,W-width),y:clamp(H-(e.clientY-b.top)*H/b.height+HANDLE_OFFSET,42,H-12)};
}
