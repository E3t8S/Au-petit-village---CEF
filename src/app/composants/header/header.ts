import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
   
   <nav class="navbar sticky-top navbar-expand-lg navbar-dark navbar-custom">
    <section class="container">

      <a class="navbar-brand" routerLink="">
        <img src="/assets/logo.png" alt="Au petit village" width="30" height="24">
      </a>

      <button class="navbar-toggler" type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <section class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">
            <a class="nav-link" aria-current="page" routerLink="/about">À propos</a>
          </li>
          <li class="nav-item" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">
            <a class="nav-link" routerLink="/contact">Contact</a>
          </li>
        </ul>
      </section>

    </section>
  </nav>
 
  `,
  styles: `
  
   .navbar-custom{
    background-color: rgb(21, 18, 23);
   }
   .navbar-nav .nav-item.is-active .nav-link {
  color: red !important;
   }

  `,
})
export class Header {

}
