import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `

    <section class="foot-box-all">
    <section class="foot-box">
      <a href="">
        <img class="social-media-icon-accueil" src="/assets/accueil.png" alt="">
      </a>
      <section class="foot-link-box">
            <a class="foot-link" href="#product-place">Nos produits</a>
            <a class="foot-link" routerLink="/about">Nous</a>   
      </section>
    </section>
    <section class="social-media-box">
      <a href="https://www.facebook.com/" target="_blank">
        <img class="social-media-icon" src="/assets/reseaux-sociaux/facebook.png" alt="Facebook">
      </a>
      <a href="https://www.instagram.com/" target="_blank">
        <img class="social-media-icon" src="/assets/reseaux-sociaux/instagram.png" alt="Instagram">
      </a>
      <a href="https://x.com/" target="_blank">
        <img class="social-media-icon" src="/assets/reseaux-sociaux/x.png" alt="X">
      </a>
    </section>
    </section>
    
    
  `,
  styles: `

    .foot-box{
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 5% 0 5%;
      margin-bottom: 5px;

    }
    .foot-link-box{
      display: flex;
      justify-content: space-evenly;
      align-items: center;
      gap: 2rem
    }
    .social-media-box{
      height: 30px;
      display: flex;
      justify-content: center;
      gap: 2rem;

    }

    .foot-link{
      color: black;
      text-decoration: none;
    }
    .social-media-icon{
      width : 15px;
    }
    .social-media-icon-accueil{
      width : 20px;
    }
    .foot-box-all{
      background-color:#FDD90B;
      margin-top:30px;
    }
    
  `,
})
export class Footer {

}
