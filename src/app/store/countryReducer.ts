import { createReducer, on } from '@ngrx/store';
import { updateCountry } from './countryAction';

export const initialState = {
  id: 0,
  name: '',
  state: [],
};

const _countryReducer = createReducer(
  initialState,
  on(updateCountry, (_state, { country }) => country)
);

export function countryReducer(state: any, action: any) {
  return _countryReducer(state, action);
}           