import express from 'express';
import cors from 'cors';
import {DRIVERS,PTS_GP,PTS_SP,EVENTS,INIT,generateRandomScenario,pickWinner} from './domain.js';

const app=express();
app.use(cors());
app.use(express.json());

const HISTORY=[]; // memoria simple

app.get('/api/health',(_,res)=>res.json({ok:true}));
app.get('/api/drivers',(_,res)=>res.json(DRIVERS));
app.get('/api/points',(_,res)=>res.json({gp:PTS_GP,sprint:PTS_SP}));
app.get('/api/events',(_,res)=>res.json(EVENTS));
app.get('/api/init',(_,res)=>res.json(INIT));
app.get('/api/sim/random',(req,res)=>{const n=parseInt(req.query.n)||1000;const out=[];for(let i=0;i<n;i++){const sim=generateRandomScenario();out.push({...sim,winner:pickWinner(sim)});}res.json(out);});

// Validar unicidad de selección por sesión
app.post('/api/sim/validate',(req,res)=>{const {session, indices}=req.body||{};if(!session||!indices||!Array.isArray(indices)||indices.length!==3){return res.status(400).json({ok:false,err:'bad_request'});}const limit=session==='s'?PTS_SP.points.length-1:PTS_GP.points.length-1;const inPlay=indices.filter(i=>i<limit);const dupes=[];inPlay.forEach((v,i)=>{for(let j=i+1;j<inPlay.length;j++){if(inPlay[j]===v) dupes.push(v);} });const valid=dupes.length===0;res.json({ok:true,valid,limit,dupes});});

// Calcular resultado del simulador (con opción de guardar)
app.post('/api/sim/compute',(req,res)=>{const {sIdx,qIdx,aIdx}=req.body||{};if(!sIdx||!qIdx||!aIdx||sIdx.length!==3||qIdx.length!==3||aIdx.length!==3){return res.status(400).json({ok:false,err:'bad_request'});}const ptsL=PTS_SP.points[sIdx[0]]+PTS_GP.points[qIdx[0]]+PTS_GP.points[aIdx[0]];const ptsM=PTS_SP.points[sIdx[1]]+PTS_GP.points[qIdx[1]]+PTS_GP.points[aIdx[1]];const ptsO=PTS_SP.points[sIdx[2]]+PTS_GP.points[qIdx[2]]+PTS_GP.points[aIdx[2]];const sim={sIdx,qIdx,aIdx,totL:INIT.L+ptsL,totM:INIT.M+ptsM,totO:INIT.O+ptsO};const winner=pickWinner(sim);if(req.query.save==='1'||req.body?.save){HISTORY.unshift({ts:Date.now(),sim,winner});if(HISTORY.length>100)HISTORY.pop();}res.json({ok:true,sim,winner,pts:{L:ptsL,M:ptsM,O:ptsO}});});

// Historial reciente
app.get('/api/sim/history',(req,res)=>{const limit=Math.min(parseInt(req.query.limit)||15,100);res.json({ok:true,items:HISTORY.slice(0,limit)});});

// Estrategia mínima para un piloto con predicción fija
app.post('/api/strategy/minimum',(req,res)=>{const {pilot,pred}=req.body||{};if(!pilot||!pred||!pred.sIdx?.length||!pred.qIdx?.length||!pred.aIdx?.length){return res.status(400).json({ok:false,err:'bad_request'});}const idxMap={L:0,M:1,O:2};const base=INIT[pilot];const sPts=PTS_SP.points[pred.sIdx[idxMap[pilot]]];const qPts=PTS_GP.points[pred.qIdx[idxMap[pilot]]];const aPts=PTS_GP.points[pred.aIdx[idxMap[pilot]]];const total=base+sPts+qPts+aPts;const theoreticalRemaining=Math.max(...PTS_SP.points)+Math.max(...PTS_GP.points)+Math.max(...PTS_GP.points);const occupied=sPts+qPts+aPts;const realisticRemaining=theoreticalRemaining-occupied;const need={};Object.entries(INIT).forEach(([k,b])=>{if(k===pilot) return;need[k]={theoretical:Math.max(0,(b+theoreticalRemaining)-total+1),realistic:Math.max(0,(b+realisticRemaining)-total+1)};});res.json({ok:true,total,need});});

const port=process.env.PORT||3001;
app.listen(port,()=>console.log('F1 backend listening on '+port));
