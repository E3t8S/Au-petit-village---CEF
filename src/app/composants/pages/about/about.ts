import { Component, OnInit } from '@angular/core';
import { Header } from '../../header/header';
import { Footer } from '../../footer/footer';
import { OurStory } from '../../../services/story';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-about',
  imports: [Header, Footer, RouterLink],
  template: `
  
    <app-header/>

    
    <section class=" container d-flex flex-column justify-content-center align-items-center story-box">
      <h3 class="text-center">Notre histoire</h3>
      <p>{{story[0].sty}}</p>
      <button routerLink="/" type="button" class="btn btn-outline-dark btn-sm">&#11160; Retour à la page d'accueil</button>
    </section>
    
    

    <app-footer/>
  `,
  styles: `
  
    .story-box{
      max-width: 600px;
      width:80%;
      gap:3rem;
      margin : 50px auto;
      padding: 10px;
      background-color:#F9D0A3 ;
      border-radius: 30px;
    }

    @media screen and (min-width:767px){
      .story-box{
        padding: 30px;
      }
    }
  
  `,
})
export class About implements OnInit {
  story : any = {} ;

  constructor(private ourStory : OurStory){}
  ngOnInit(): void {
    this.story=this.ourStory.story;
  }
}
