import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SortByNamePipe } from '../../pipes/sort-by-name-pipe';
import { FormsModule } from '@angular/forms';
import { SortByPricePipe } from '../../pipes/sort-by-price-pipe';


@Component({
  selector: 'app-catalogue',
  imports: [CommonModule, RouterLink, SortByNamePipe, SortByPricePipe, FormsModule],
  template: `

     <section class="container mb-4" id="product-place">
      <section class="row justify-content-center">
        <section class="col-12 col-md-6">
          <input type="text" class="form-control search-box" placeholder="Recherche ton personnage" [(ngModel)]="searchTerm">
        </section>
      </section>
    </section>

    <section class="container">
    <section class="row justify-content-center mt-2">
      <section class="col-12 col-md-6 d-flex justify-content-center gap-4">
        <button class="btn-style" (click)="sortOrder='desc'">Du plus au moins cher</button>
        <button class="btn-style" (click)="sortOrder='asc'">Du moins au plus cher</button>
      </section>
    </section>
    </section>


    <section class="container">
      <section class="row justify-content-center">
        <section *ngFor="let product of (products | sortByName :searchTerm | sortByPrice: sortOrder)" class="col-12 col-md-6 col-lg-4 mb-4 d-flex justify-content-center">
          <a [routerLink]="['/product', product.id]" target="_blank" class="text-decoration-none">
          <section class="card h-100 text-center align-items-center">
            <section class="image-wrapper" style="position: relative;">
              <img src="{{product.image}}" class="card-img-top" alt="{{product.name}}">
              <span class="price">{{product.price | currency:'EUR'}}</span>
            </section>
            <section class="card-body">
              <h4 class="card-title">{{product.name}}</h4>
              <p class="card-text">{{product.description}}</p> 
            </section>
          </section>
          </a>
        </section>
      </section>
    </section>
  `,
  styles: `
  .card{
    max-width: 400px;
    margin: 20px 20px 40px 20px;
    background-color: rgba(218, 0, 30, 0.5)
  }
  .card img{
    width:200px;
    margin-top: 10px;
    border-radius: 40% 40% 15% 40%;
  }
  .image-wrapper {
  position: relative; 
}
.price{
  position: absolute;
  bottom: 0px;
  right: 0px;
  background-color:#FDD90B;
  border-radius:50%;
  border :2px solid #151217 ;
  padding: 5px;
}
.search-box{
  margin:60px 5px 0 5px;
  border: thick double rgb(218, 0, 30);
  background-color: rgba(218, 0, 30, 0.5);
}
.search-box:hover{
  cursor:text;
}
.btn-style{
  background-color:#F9D0A3;
  border:none;
  border-radius:20px;
  padding:5px;
  font-size:0.75rem;
}

  `,
})
export class Catalogue implements OnInit {
  products : any [] = [];

  constructor (private productsService : ProductsService ) {}
  ngOnInit(): void {
    this.products = this.productsService.products;
  }
  
 searchTerm: string = ''
 sortOrder: 'asc' | 'desc' = 'asc';

}
