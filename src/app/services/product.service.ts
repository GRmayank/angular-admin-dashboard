import { Injectable } from '@angular/core';

export interface Product { id:number; name:string; category:string; price:number; stock:number }

@Injectable({ providedIn:'root'})
export class ProductService {
  private products: Product[] = [
    {id:1, name:'Laptops', category:'Electronics', price:49.99, stock:22},
    {id:2, name:'Tablets', category:'Electronics', price:29.99, stock:30},
    {id:3, name:'Mobile Phones', category:'Electronics', price:19.99, stock:70},
    {id:4, name:'Fridge', category:'Electronics', price:89.5, stock:2},
    {id:5, name:'Wireless Mouse', category:'Electronics', price:25.0, stock:20}
  ];
  list(){ return [...this.products]; }
  create(p: Partial<Product>){ const id = this.products.length?this.products[this.products.length-1].id+1:1; this.products.push({...p as Product, id}); }
  update(p: Product){ const idx = this.products.findIndex(x=>x.id===p.id); if(idx>-1) this.products[idx]= {...p}; }
  delete(id:number){ const idx = this.products.findIndex(x=>x.id===id); if(idx>-1) this.products.splice(idx,1); }
}
