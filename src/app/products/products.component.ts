import { Component } from '@angular/core';
import { ServeService } from '../serve.service';
import { Iproducts } from '../interfaces/iproducts';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-products',
  // imports: [RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
  
export class ProductsComponent {
  recipes:Iproducts[] = [];
  constructor(private _serve:ServeService,private router:Router){
    this.recipes = this._serve.recipes;
  }


  clicked(id:number){
    console.log(id);
  }

  Switch(id:number){
    // this.router.navigateByUrl(`product/${id}`);
    this.router.navigate(['product',id]);
  }
}
