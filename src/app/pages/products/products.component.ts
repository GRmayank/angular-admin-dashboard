import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({ selector:'app-products', templateUrl:'./products.component.html' })
export class ProductsComponent implements OnInit{
  list: Product[] = [];
  modalOpen = false; modalMode: 'add'|'edit' = 'add';
  modalItem: Product;
  prodForm: FormGroup;

  constructor(private prodSvc: ProductService, private fb: FormBuilder){
    this.prodForm = this.fb.group({ name:['',Validators.required], category:['',Validators.required], price:[0, [Validators.required, Validators.min(0)]], stock:[0, [Validators.required, Validators.min(0)]] });
  }

  ngOnInit(){ this.list = this.prodSvc.list(); }
  open(mode:'add'|'edit', item?:Product){ this.modalMode = mode; this.modalItem = item? {...item} : { id:0, name:'', category:'', price:0, stock:0 }; this.prodForm.reset({ name:this.modalItem.name, category:this.modalItem.category, price:this.modalItem.price, stock:this.modalItem.stock }); this.modalOpen = true; }
  close(){ this.modalOpen = false; this.list = this.prodSvc.list(); }
  save(){ if(this.prodForm.valid){ const v = this.prodForm.value; if(this.modalMode === 'add'){ this.prodSvc.create(v); } else { this.prodSvc.update({...this.modalItem, ...v}); } this.close(); } }
  del(id:number){ if(confirm('Delete product?')){ this.prodSvc.delete(id); this.list = this.prodSvc.list(); } }
}
