// js/app.js
import { watchAuth } from './auth.js';
document.addEventListener('DOMContentLoaded',()=>{
  watchAuth(user=>{
    document.querySelectorAll('[data-auth="in"]').forEach(el=>el.classList.toggle('hidden',!user));
    document.querySelectorAll('[data-auth="out"]').forEach(el=>el.classList.toggle('hidden',!!user));
    if(user)document.querySelectorAll('[data-user-name]').forEach(el=>el.textContent=user.displayName||user.email||'User');
  });
  console.log('[Local Food Stop - Authentic Kenyan Flavors] Ready.');
});
export const debounce=(fn,d=300)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),d);}};
export const formatCurrency=(n,c='USD')=>new Intl.NumberFormat('en-US',{style:'currency',currency:c}).format(n);
export const truncate=(s,l=140)=>s.length>l?s.slice(0,l).trimEnd()+'...':s;
