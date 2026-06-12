import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DemoCountry } from './demo-country/demo-country';

const routes: Routes = [
  {
    path: '',
    component: DemoCountry,
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
