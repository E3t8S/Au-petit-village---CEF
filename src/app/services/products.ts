import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  products = [
    {
        
        "id": 1,
        "name": "Astérix",
        "description": "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates ut iure ad neque, vel ratione unde odit eum cupiditate repellat totam quo esse praesentium earum, quas quasi aliquam accusamus doloribus ipsam et perferendis ex exercitationem qui? Placeat, corrupti ipsum temporibus magni natus necessitatibus culpa possimus, laudantium quisquam asperiores nemo? Reiciendis!",
        "price": 50.0,
        "image": "assets/produits/asterixf.jpg"

    },
    {
        
        "id": 2,
        "name": "Obélix",
        "description": "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates ut iure ad neque, vel ratione unde odit eum cupiditate repellat totam quo esse praesentium earum, quas quasi aliquam accusamus doloribus ipsam et perferendis ex exercitationem qui? Placeat, corrupti ipsum temporibus magni natus necessitatibus culpa possimus, laudantium quisquam asperiores nemo? Reiciendis!",
        "price": 50.0,
        "image": "assets/produits/obelixf.jpg"

    },
    {
        
        "id": 3,
        "name": "Idéfix",
        "description": "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates ut iure ad neque, vel ratione unde odit eum cupiditate repellat totam quo esse praesentium earum, quas quasi aliquam accusamus doloribus ipsam et perferendis ex exercitationem qui? Placeat, corrupti ipsum temporibus magni natus necessitatibus culpa possimus, laudantium quisquam asperiores nemo? Reiciendis!",
        "price": 42.5,
        "image": "assets/produits/idefixf.jpg"

    },
    {
        
        "id": 4,
        "name": "Panoramix",
        "description": "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates ut iure ad neque, vel ratione unde odit eum cupiditate repellat totam quo esse praesentium earum, quas quasi aliquam accusamus doloribus ipsam et perferendis ex exercitationem qui? Placeat, corrupti ipsum temporibus magni natus necessitatibus culpa possimus, laudantium quisquam asperiores nemo? Reiciendis!",
        "price": 37.0,
        "image": "assets/produits/panoramixf.jpg"

    },
    {
        
        "id": 5,
        "name": "Assurancetourix",
        "description": "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates ut iure ad neque, vel ratione unde odit eum cupiditate repellat totam quo esse praesentium earum, quas quasi aliquam accusamus doloribus ipsam et perferendis ex exercitationem qui? Placeat, corrupti ipsum temporibus magni natus necessitatibus culpa possimus, laudantium quisquam asperiores nemo? Reiciendis!",
        "price": 29.99,
        "image": "assets/produits/assurancetourixf.jpg"

    }
  ]

getProductById(id: number) {
  return this.products.find(product => product.id === id);
}

}
