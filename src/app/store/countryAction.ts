import {createAction, props} from '@ngrx/store';

export const updateCountry = createAction(
  '[Country] Update Country',
  props<{ country: any }>()
);