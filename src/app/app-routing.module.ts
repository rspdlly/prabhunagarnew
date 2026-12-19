import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { PrabhuparamparaComponent } from './prabhuparampara/prabhuparampara.component';
import { UtsavasComponent } from './utsavas/utsavas.component';
import { SevaluComponent } from './sevalu/sevalu.component';
import { BhajanaluComponent } from './bhajanalu/bhajanalu.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'prabhuparampara', component: PrabhuparamparaComponent },
  { path: 'utsavas', component: UtsavasComponent },
  { path: 'sevalu', component: SevaluComponent },
  { path: 'bhajanalu', component: BhajanaluComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
