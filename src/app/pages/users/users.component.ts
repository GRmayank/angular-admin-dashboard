import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../../services/user.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({ selector:'app-users', templateUrl:'./users.component.html' })
export class UsersComponent implements OnInit{
  all: User[] = [];
  q = '';
  roleFilter = '';
  perPage = 8;
  currentPage = 1;
  modalOpen = false; modalMode: any = 'view';
  modalUser: User;
  userForm: FormGroup;
  Math = Math;

  constructor(private userSvc: UserService, private fb: FormBuilder){
    this.userForm = this.fb.group({ name:['', Validators.required], email:['', [Validators.required, Validators.email]], role:['user', Validators.required] });
  }

  ngOnInit(){ this.all = this.userSvc.list(); }

  filtered(){
    return this.all.filter(u=>{
      let ok = true;
      if(this.q) ok = (u.name.toLowerCase().includes(this.q.toLowerCase()) || u.email.toLowerCase().includes(this.q.toLowerCase()));
      if(this.roleFilter) ok = ok && (u.role === this.roleFilter);
      return ok;
    });
  }
  paged(){ const f = this.filtered(); const start = (this.currentPage-1)*this.perPage; return f.slice(start, start+this.perPage); }
  totalPages(){ return Math.ceil(this.filtered().length / this.perPage) || 1; }
  setPage(p:number){ if(p<1) p=1; if(p>this.totalPages()) p=this.totalPages(); this.currentPage=p; }

  open(mode:'add'|'edit'|'view', u?:User){
    this.modalMode = mode;
    this.modalUser = u? {...u}: { id:0, name:'', email:'', role:'user', joined: new Date().toISOString() };
    this.userForm.reset({ name:this.modalUser.name, email:this.modalUser.email, role:this.modalUser.role });
    this.modalOpen = true;
  }
  close(){ this.modalOpen = false; }
  save(){ if(this.userForm.valid){ const val = this.userForm.value; if(this.modalMode==='add'){ this.userSvc.create({ ...(val as any) }); } else { const upd = {...this.modalUser, ...val}; this.userSvc.update(upd as User); } this.all = this.userSvc.list(); this.close(); } }
  del(id:number){ if(confirm('Delete user?')){ this.userSvc.delete(id); this.all = this.userSvc.list(); } }
}
