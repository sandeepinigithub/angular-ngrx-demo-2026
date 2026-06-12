import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { DemoCountry } from './demo-country/demo-country';
import { FormsModule } from '@angular/forms';
import { countryReducer } from './store/countryReducer';

const initialState = {
  country: {
    id: 0,
    name: '',
    state: [],
  },
};

@NgModule({
  declarations: [App, DemoCountry],
  imports: [
    BrowserModule,
    AppRoutingModule,
    StoreModule.forRoot({ country: countryReducer }, { initialState: initialState as any }),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: true,
    }),
    FormsModule,
  ],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
