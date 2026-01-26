import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [Header, Footer, RouterLink],
  template: `

    <app-header/>
    
    <section class="container d-flex flex-column justify-content-center align-items-center text-center gap-3 contact-box">
        <h3>Contactez un Gaulois</h3>
        <section class="container">
          <form action="" class="d-flex flex-column gap-3">
            <section>
              <input type="text"  class="form-control" placeholder="Votre nom"/>
            </section>
            <section>
              <input type="email" class="form-control" id="exampleInputEmail1" placeholder="Votre email" aria-describedby="emailHelp">
            </section>
            <section>
              <input type="tel"  class="form-control" placeholder="Votre numéro de téléphone"/></section>
            <section>
              <textarea class="form-control" id="exampleFormControlTextarea1"placeholder="Votre message" rows="8"></textarea>
            </section>
            <section class="btn-move">
              <button type="submit" class="btn btn-custom">Envoyer</button>
            </section>
          </form>
        </section>
        <button routerLink="/" type="button" class="btn btn-outline-dark btn-sm">&#11160; Retour à la page d'accueil</button>     
    </section>

    <app-footer/>
    
  `,
  styles: `
  
  .contact-box{
    margin: 30px auto;
    max-width: 300px;
    padding: 20px 10px 20px 10px;
    border-radius: 20px;
    background: #ffffff;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15), 0 5px 15px rgba(0, 0, 0, 0.1);
  }
  .btn-custom{
    background-color:#F9D0A3;
  }

  @media screen and (min-width:767px){
    .contact-box{
      max-width:600px;
    }
  }
  @media screen and (min-width: 1024px) {
  .contact-box {
    max-width: 900px;
  }
}

`,
})
export class Contact {

}
