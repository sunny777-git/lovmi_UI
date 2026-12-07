"use client";
import {createContext,useContext,useMemo,useState} from "react";
import type {Product} from "@/lib/products";
type Ctx={cart:Record<number,number>;add:(p:Product)=>void;remove:(id:number)=>void;count:number;total:number};
const StoreContext=createContext<Ctx|null>(null);
export function StoreProvider({children}:{children:React.ReactNode}){const [cart,setCart]=useState<Record<number,number>>({});const add=(p:Product)=>setCart(c=>({...c,[p.id]:(c[p.id]||0)+1}));const remove=(id:number)=>setCart(c=>{const n={...c};if((n[id]||0)<=1)delete n[id];else n[id]--;return n});const count=Object.values(cart).reduce((a,b)=>a+b,0);const total=Object.entries(cart).reduce((s,[id,q])=>s+(Number(id) ? 0:0),0)+Object.entries(cart).reduce((s,[id,q])=>{const priceMap:Record<number,number>={1:60,2:137,3:189,4:42,5:32,6:265,7:29,8:20,9:199,10:99,11:149,12:110};return s+(priceMap[Number(id)]||0)*q},0);const value=useMemo(()=>({cart,add,remove,count,total}),[cart,count,total]);return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>}
export function useStore(){const v=useContext(StoreContext);if(!v)throw new Error("useStore must be inside StoreProvider");return v}
