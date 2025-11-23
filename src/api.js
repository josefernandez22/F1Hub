// Cliente API: detecta backend y provee funciones
const API_BASE = localStorage.getItem('apiBase') || 'http://localhost:3001';
async function health(){try{const r=await fetch(API_BASE+'/api/health');return r.ok;}catch(e){return false;}}
async function getDrivers(){const r=await fetch(API_BASE+'/api/drivers');return r.json();}
async function getPoints(){const r=await fetch(API_BASE+'/api/points');return r.json();}
async function getInit(){const r=await fetch(API_BASE+'/api/init');return r.json();}
async function getRandomSims(n=1000){const r=await fetch(API_BASE+`/api/sim/random?n=${n}`);return r.json();}
async function validateSession(session,indices){const r=await fetch(API_BASE+'/api/sim/validate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({session,indices})});return r.json();}
async function computeSim(payload){const r=await fetch(API_BASE+'/api/sim/compute',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});return r.json();}
// Export mínimo necesario por ahora
window.F1Api={API_BASE,health,getRandomSims,validateSession,computeSim};
// Prefetch no bloqueante cuando hay backend
(async()=>{try{if(await health()){Promise.allSettled([getDrivers(),getPoints(),getInit()]);}}catch(_){}})();
