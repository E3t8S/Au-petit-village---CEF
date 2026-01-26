import { RouterModule,Routes } from '@angular/router';
import { About } from './composants/pages/about/about';
import { Contact } from './composants/contact/contact';
import { Home } from './composants/pages/home/home';
import { ProductDetailComponent } from './composants/pages/product/product';

export const routes: Routes = [
    {path:"", component:Home},
    {path:"about", component: About},
    {path:"contact", component: Contact},
    {path:"product/:id", component: ProductDetailComponent}
];
