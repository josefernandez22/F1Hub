// Dominio F1: drivers, puntos, sesiones y simulación
export class Driver{constructor(key,name,team,color){this.key=key;this.name=name;this.team=team;this.color=color;}}
export class PointsTable{constructor(label,points){this.label=label;this.points=points;}}
export class Event{constructor(key,name,type){this.key=key;this.name=name;this.type=type;}}

export const DRIVERS=[
  new Driver('L','Lando Norris','McLaren','#ff8700'),
  new Driver('M','Max Verstappen','Red Bull','#105bd8'),
  new Driver('O','Oscar Piastri','McLaren','#f5b900'),
];
export const PTS_GP=new PointsTable('GP',[25,18,15,12,10,8,6,4,2,1,0]);
export const PTS_SP=new PointsTable('Sprint',[8,7,6,5,4,3,2,1,0]);
export const EVENTS=[
  new Event('s_qatar','Sprint de Qatar','sprint'),
  new Event('gp_qatar','GP de Qatar','gp'),
  new Event('gp_abu','GP de Abu Dhabi','gp'),
];

export const INIT={L:390,M:366,O:366};

export function generateRandomScenario(){
  const pick=(limit)=>{let arr=[];while(arr.length<3){let v=Math.floor(Math.random()*(limit+2));if(v>limit)v=limit;arr.push(v);}for(let i=0;i<2;i++)for(let j=i+1;j<3;j++)if(arr[i]===arr[j]&&arr[i]<limit)arr[j]=Math.min(arr[j]+1,limit);return arr;};
  const sIdx=pick(8), qIdx=pick(10), aIdx=pick(10);
  const ptsL=PTS_SP.points[sIdx[0]]+PTS_GP.points[qIdx[0]]+PTS_GP.points[aIdx[0]];
  const ptsM=PTS_SP.points[sIdx[1]]+PTS_GP.points[qIdx[1]]+PTS_GP.points[aIdx[1]];
  const ptsO=PTS_SP.points[sIdx[2]]+PTS_GP.points[qIdx[2]]+PTS_GP.points[aIdx[2]];
  const totL=INIT.L+ptsL, totM=INIT.M+ptsM, totO=INIT.O+ptsO;
  return {sIdx,qIdx,aIdx,totL,totM,totO};
}
export function pickWinner(sim){let w='Lando';const top=Math.max(sim.totL,sim.totM,sim.totO);if(sim.totM===top && sim.totM>=sim.totL && sim.totM>=sim.totO)w='Max';if(sim.totO===top && sim.totO>sim.totM && sim.totO>=sim.totL)w='Oscar';return w;}
