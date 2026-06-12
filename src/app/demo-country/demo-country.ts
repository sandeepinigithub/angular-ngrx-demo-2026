import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { updateCountry } from '../store/countryAction';

@Component({
  selector: 'app-demo-country',
  standalone: false,
  templateUrl: './demo-country.html',
  styleUrl: './demo-country.scss',
})
export class DemoCountry implements OnInit {

  countryId: number = 0;

  countryList = [
    {
      id: 1,
      name: 'India',
      state: ['Maharashtra', 'Gujarat', 'Rajasthan'],
    },
    {
      id: 2,
      name: 'USA',
      state: ['California', 'Florida', 'Texas'],
    }
  ]

  constructor(private _store: Store) { }
  ngOnInit(): void {
    this._store.select((state: any) => state?.country).subscribe((data: any) => {
      console.log('Country Data from Store:', data);
      this.countryId = data?.id;
    });
  }

  onCountryChange(event: any) {
    this.countryId = event.target.value;
    const country = this.countryList.find(c => c.id === +this.countryId);

    if (country) {
      this._store.dispatch(updateCountry({ country }));
    }
  }
}
