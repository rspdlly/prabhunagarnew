import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { PrabhuparamparaComponent } from './prabhuparampara/prabhuparampara.component';
import { UtsavasComponent } from './utsavas/utsavas.component';
import { SevaluComponent } from './sevalu/sevalu.component';
import { RouterModule,Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FooterComponent } from './footer/footer.component';
import { BhajanaluComponent } from './bhajanalu/bhajanalu.component';
import { TranslateDirective } from './translate.directive';




const routes:Routes=[
  { path:'',component:HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'prabhuparampara',component:PrabhuparamparaComponent},
  { path: 'utsavas', component: UtsavasComponent },
  { path: 'sevalu', component: SevaluComponent },
  { path: 'bhajanalu', component: BhajanaluComponent },
  
]

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    AboutComponent,
    UtsavasComponent,
    FooterComponent,
    SevaluComponent,
    BhajanaluComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    TranslateDirective,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
