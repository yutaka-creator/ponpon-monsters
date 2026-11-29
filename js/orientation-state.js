// Match the CSS orientation query, including square viewports.
export function bindOrientation(win, onChange){
 const query=win.matchMedia('(orientation: landscape)');
 let landscape=query.matches;
 const sync=()=>{const next=query.matches;if(next!==landscape){landscape=next;onChange(next);}};
 if(query.addEventListener)query.addEventListener('change',sync);else query.addListener?.(sync);
 win.addEventListener('resize',sync);
 return {get landscape(){return landscape;},dispose(){if(query.removeEventListener)query.removeEventListener('change',sync);else query.removeListener?.(sync);win.removeEventListener('resize',sync);}};
}
