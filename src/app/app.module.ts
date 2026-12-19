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
import { FormsModule } from '@angular/forms';
import { FooterComponent } from './footer/footer.component';
import { BhajanaluComponent } from './bhajanalu/bhajanalu.component';
import { TranslateDirective } from './translate.directive';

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
    PrabhuparamparaComponent,
    TranslateDirective
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
