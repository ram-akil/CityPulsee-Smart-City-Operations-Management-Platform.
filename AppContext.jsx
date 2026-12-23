import { createContext, useContext, useEffect, useState } from 'react';
import { initialIssues, initialTraffic } from '../data/seed';
const Ctx=createContext(null);
export function AppProvider({children}){
 const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('cp-user')||'null'));
 const [issues,setIssues]=useState(()=>JSON.parse(localStorage.getItem('cp-issues')||'null')||initialIssues);
 const [traffic,setTraffic]=useState(()=>JSON.parse(localStorage.getItem('cp-traffic')||'null')||initialTraffic);
 useEffect(()=>localStorage.setItem('cp-user',JSON.stringify(user)),[user]);
 useEffect(()=>localStorage.setItem('cp-issues',JSON.stringify(issues)),[issues]);
 useEffect(()=>localStorage.setItem('cp-traffic',JSON.stringify(traffic)),[traffic]);
 const login=(role)=>setUser({name:role==='admin'?'Operations Admin':'City Resident',role});
 return <Ctx.Provider value={{user,login,logout:()=>setUser(null),issues,setIssues,traffic,setTraffic}}>{children}</Ctx.Provider>
}
export const useApp=()=>useContext(Ctx);
