import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { formReducer } from './store/reducers/form.reducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { FormEffects } from './store/effects/form.effects';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({ form: formReducer }),
    provideStoreDevtools({ maxAge: 25 }),
    provideEffects([FormEffects]),
    provideHttpClient()
  ]
};