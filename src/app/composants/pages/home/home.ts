import { Component } from '@angular/core';
import { Header } from '../../header/header';
import { Footer } from "../../footer/footer";
import { Catalogue } from "../../catalogue/catalogue";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-home',
  imports: [Header, Footer, Catalogue,CommonModule, FormsModule],
  template:`
    <app-header/>
    <section class="titre">
      <h1>Au petit Village</h1>
    </section>
    <section class="bienvenue">
      <p>Plongez dans l'univers Gaulois avec nos figurines faites mains inspirées d'Astérix et Obélix.</p>
      <h2>Bienvenue Au petit village</h2>
    </section>

    <app-catalogue/>

    <section>
      <button><a href="">&#11161;</a></button>
    </section>


    <app-footer/>
  `,
  styles: `
    .titre{
      width: 100%;              
      min-height: 50vh;           
      display: flex;
      justify-content: center;  
      align-items: center;     
      background-image: linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), url("/assets/asterixFond.jpg");
      background-size: cover ;
      background-repeat: no-repeat;
      background-position: center;  
    }
    h1 {
      color: #F9D0A3 ;
      font-size: 2rem;
      font-weight: 800;
      text-shadow: 2px 2px 6px rgba(0,0,0,0.6);
    }



    .bienvenue{
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin : 10px;
      padding: 10px;
      background-color: rgba(253, 217, 11, 0.5);
      border-radius: 20px
    }

    @media screen and (min-width:991px){
      .titre{
        min-height: 100vh
      }
    }
    
  `,
})
export class Home {
  
  products: any[] = [];
  searchTerm: string = ''
}
