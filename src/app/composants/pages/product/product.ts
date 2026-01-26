import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../../services/products';
import { CommonModule } from '@angular/common';
import { Header } from "../../header/header";
import { Footer } from "../../footer/footer";

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink, Header, Footer, RouterLink],
  template: `

  <app-header/>

    <section class="container mt-4 text-center product-box" *ngIf="product">
      <section class="card mx-auto product-card" style="max-width: 600px;">
        <img [src]="product.image" class="card-img-top h-100" [alt]="product.name"/>
        <section class="card-body">
          <h2 class="card-title text-uppercase">{{ product.name }}</h2>
          <p class="card-text">{{ product.description }}</p>
          <p class="card-text"><strong>{{ product.price | currency:'EUR' }}</strong></p>
          <button class="btn btn-secondary" routerLink="/">&#11160; Retour</button>
        </section>
      </section>
    </section>

  <app-footer/>

  `,
  styles:`
  
    .product-box{
      background-color:#F9D0A3 ;
      margin-bottom: 60px;
      border-radius:15%;
    }
    .product-card{
      border:none;
      border-radius:15%;
      background-color:#F9D0A3;
    }
    .card-img-top{
      border-radius:20%;
    }
  
  `,
})
export class ProductDetailComponent implements OnInit {
  product: any;

  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productsService.getProductById(id);
  }
}
