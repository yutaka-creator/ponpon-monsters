export const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export const initialPose=()=>({x:.5,y:.65,size:.4});
export function movePose(p,dx,dy,w,h){return {...p,x:clamp(p.x+dx/Math.max(1,w),0,1),y:clamp(p.y+dy/Math.max(1,h),0,1)};}
export function scalePose(p,ratio){return {...p,size:clamp(p.size*(Number.isFinite(ratio)&&ratio>0?ratio:1),.15,.85)};}
export const nextFacing=f=>f==='environment'?'user':'environment';
