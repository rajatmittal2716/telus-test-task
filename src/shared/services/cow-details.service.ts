import { Injectable } from '@angular/core';
import { CowDetailsModel } from '../models/cow-details.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CowDetailsService {
  private storageKey = 'cow_list';
  private cows$ = new BehaviorSubject<CowDetailsModel[]>(this.load());
  filters = {
    tagValue: '',
    statusValue: '',
    penValue: ''
  }

  statusOptionsList = [
    { label: 'Active', value: 'Active' },
    { label: 'In Treatment', value: 'In Treatment' },
    { label: 'Deceased', value: 'Deceased' }
  ];
  penOptionsList = [
    { value: 'Pen 1', label: 'Pen 1' },
    { value: 'Pen 2', label: 'Pen 2' },
    { value: 'Pen 3', label: 'Pen 3' },
    { value: 'Pen 4', label: 'Pen 4' },
  ];

  genderOptionsList = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
  ]

  private load(): CowDetailsModel[] {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : [];
  }

  get cows() { return this.cows$.asObservable(); }

  addCow(cow: any) {
    const list = [...this.cows$.getValue(), cow];

    this.cows$.next(list);

    localStorage.setItem(this.storageKey, JSON.stringify(list));
  }

  getCowByEarTag(tag: string) {
    return this.cows$.getValue().find(c => c.earTag === tag);
  }

  getFilters() {
    return this.filters;
  }

  setFilters(filters: { tagValue: any, statusValue: any, penValue: any }) {
    this.filters = filters;

  }
}
