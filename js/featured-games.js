import {featuredProgress} from './featured-model.js?v=115700';
import {loadRecords} from './battle-records.js?v=115700';
import {cases} from './detective-model.js?v=115700';
import {read} from './save-store.js?v=115700';
function saved(key){try{return JSON.parse(read(key)||'null')}catch{return null}}
function render(){let clears=[];try{clears=loadRecords(localStorage).clears}catch{}const p=featuredProgress(clears,cases.map(c=>c.id),saved('ponpon-catcher.shop.v1')?.detectiveClaims,saved('ponpon-catcher.invader.v1'));document.querySelectorAll('[data-feature-progress]').forEach(el=>el.textContent=p[el.dataset.featureProgress]);}
for(const event of ['ponpon:tab','ponpon:save'])document.addEventListener(event,render);window.addEventListener('pageshow',render);window.addEventListener('focus',render);render();
