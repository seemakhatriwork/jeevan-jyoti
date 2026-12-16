import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './pages/contact/contact.component';
import { ContentComponent } from './pages/content.component';
import { pages } from './site-pages';

const routes: Routes = [
  {path:'',component:HomeComponent,title:'Jeevan Jyoti Shining Powder | Brass & Copper Cleaning Powder'},
  {path:'product',component:HomeComponent,title:'Jeevan Jyoti Shining Powder | Brass & Copper Cleaning Powder'},
  {path:'contact',component:ContactComponent,title:'Order and Product Enquiries | Jeevan Jyoti'},
  {path:'hi/contact',component:ContactComponent,title:'उत्पाद और ऑर्डर संबंधी पूछताछ | जीवन ज्योति',data:{lang:'hi'}},
  ...Object.entries(pages).map(([path,content]) => ({
    path, component:path === 'hi' ? HomeComponent : ContentComponent, title:(content.seoTitle || content.heading) + ' | Jeevan Jyoti', data:{content}
  })),
  {path:'**',component:ContentComponent,title:'Page not found | Jeevan Jyoti',data:{content:{heading:'Page not found',description:'Use the site navigation to find product and contact information.',action:['Return home','/']}}}
];

@NgModule({imports:[RouterModule.forRoot(routes,{initialNavigation:'enabledBlocking',scrollPositionRestoration:'enabled',anchorScrolling:'enabled'})],exports:[RouterModule]})
export class AppRoutingModule {}
