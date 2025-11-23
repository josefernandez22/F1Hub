// Proyecto simplificado F1 Championship Analyzer
// Estructura: este archivo centraliza lógica compartida y expone helpers a window.F1App

const INIT = { L:390, M:366, O:366 };
const PTS_GP = [25,18,15,12,10,8,6,4,2,1,0];
const PTS_SP = [8,7,6,5,4,3,2,1,0];

function calcTotals(points){
  return {
    L: INIT.L + points.s.L + points.q.L + points.a.L,
    M: INIT.M + points.s.M + points.q.M + points.a.M,
    O: INIT.O + points.s.O + points.q.O + points.a.O,
  };
}

function leaderKey(t){ const max=Math.max(t.L,t.M,t.O); if(t.M===max && t.M>=t.L && t.M>=t.O) return 'M'; if(t.O===max && t.O>t.M && t.O>=t.L) return 'O'; return 'L'; }

function buildScenarioDetail(raw){
  let cum = { L:INIT.L, M:INIT.M, O:INIT.O };
  const sessions=[{k:'s',name:'Sprint',arr:PTS_SP,idxs:raw.sIdx},{k:'q',name:'Qatar',arr:PTS_GP,idxs:raw.qIdx},{k:'a',name:'Abu Dhabi',arr:PTS_GP,idxs:raw.aIdx}];
  let html='<div class="sub-detail">';
  html+='<table><thead><tr><th>Sesión</th><th>Lando</th><th>Max</th><th>Oscar</th><th>Acumulado</th><th>Líder</th></tr></thead><tbody>';
  sessions.forEach(sess=>{
    const lPts=sess.arr[sess.idxs[0]]; const mPts=sess.arr[sess.idxs[1]]; const oPts=sess.arr[sess.idxs[2]];
    cum.L+=lPts; cum.M+=mPts; cum.O+=oPts;
    const leader=leaderKey(cum);
    const posLabel=(arr,i)=> arr[i]===0?'Fuera':(i+1)+'°';
    html+=`<tr><td><strong>${sess.name}</strong></td><td>+${lPts} <span class="small">(${posLabel(sess.arr,sess.idxs[0])})</span></td><td>+${mPts} <span class="small">(${posLabel(sess.arr,sess.idxs[1])})</span></td><td>+${oPts} <span class="small">(${posLabel(sess.arr,sess.idxs[2])})</span></td><td>L:${cum.L} M:${cum.M} O:${cum.O}</td><td><span class="badge ${leader==='L'?'green':''}">${leader}</span></td></tr>`;
  });
  html+='</tbody></table></div>';
  return html;
}

function probabilitySegments(stats){
  const total=stats.L+stats.M+stats.O || 1;
  return {
    L: (stats.L/total*100).toFixed(1),
    M: (stats.M/total*100).toFixed(1),
    O: (stats.O/total*100).toFixed(1)
  };
}

function generateRandomScenario(){
  const getPositions=(limit)=>{let arr=[];while(arr.length<3){let v=Math.floor(Math.random()* (limit+2));if(v>limit) v=limit;arr.push(v);}for(let i=0;i<2;i++)for(let j=i+1;j<3;j++)if(arr[i]===arr[j]&&arr[i]<limit)arr[j]=Math.min(arr[j]+1,limit);return arr;};
  const sIdx=getPositions(8), qIdx=getPositions(10), aIdx=getPositions(10);
  const ptsL=PTS_SP[sIdx[0]]+PTS_GP[qIdx[0]]+PTS_GP[aIdx[0]];
  const ptsM=PTS_SP[sIdx[1]]+PTS_GP[qIdx[1]]+PTS_GP[aIdx[1]];
  const ptsO=PTS_SP[sIdx[2]]+PTS_GP[qIdx[2]]+PTS_GP[aIdx[2]];
  return { sIdx,qIdx,aIdx,totL:INIT.L+ptsL,totM:INIT.M+ptsM,totO:INIT.O+ptsO };
}

function pickWinner(sim){ let w='Lando'; const top=Math.max(sim.totL,sim.totM,sim.totO); if(sim.totM===top && sim.totM>=sim.totL && sim.totM>=sim.totO) w='Max'; if(sim.totO===top && sim.totO>sim.totM && sim.totO>=sim.totL) w='Oscar'; return w; }

// Auto-uso ligero para demostrar utilización y evitar advertencias (no impacta páginas)
(function demoUse(){const sample=generateRandomScenario();const winner=pickWinner(sample);const miniStats={L:winner==='Lando'?1:0,M:winner==='Max'?1:0,O:winner==='Oscar'?1:0};probabilitySegments(miniStats);buildScenarioDetail(sample);const totalsExample=calcTotals({s:{L:0,M:0,O:0},q:{L:0,M:0,O:0},a:{L:0,M:0,O:0}});leaderKey(totalsExample);})();

window.F1App={buildScenarioDetail,probabilitySegments,generateRandomScenario,pickWinner,INIT,PTS_GP,PTS_SP};
