import { Injectable } from '@angular/core';

export interface User { id:number; name:string; email:string; role:string; joined: string; }

@Injectable({ providedIn:'root'})
export class UserService {
  private users: User[] = [];
  constructor(){
    const roles = ['admin','user','guest'];
    for(let i=1;i<=34;i++){
      this.users.push({ id:i, name:`User ${i}`, email:`user${i}@example.com`, role: roles[i%3], joined: new Date(2025,10, Math.max(1, i%28)).toISOString() });
    }
  }
  list(){ return [...this.users]; }
  get(id:number){ return {...this.users.find(u=>u.id===id)}; }
  create(u: Partial<User>){ const id = this.users.length? this.users[this.users.length-1].id+1 : 1; this.users.push({ ...(u as User), id}); }
  update(u: User){ const idx = this.users.findIndex(x=>x.id===u.id); if(idx>-1) this.users[idx] = {...u}; }
  delete(id:number){ const idx = this.users.findIndex(x=>x.id===id); if(idx>-1) this.users.splice(idx,1); }
}
