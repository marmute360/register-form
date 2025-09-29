import { ApplicationConfig } from "@angular/core";
import { provideEffects } from "@ngrx/effects";
import { provideStore } from "@ngrx/store";
import { provideStoreDevtools } from "@ngrx/store-devtools";
import { FormEffects } from "../../store/effects/form.effects";
import { formReducer } from "../../store/reducers/form.reducer";

export const ngrxConfig: ApplicationConfig = {
    providers: [
        provideStore({ form: formReducer }),
        provideStoreDevtools({ maxAge: 25 }),
        provideEffects([FormEffects]),
    ]
}