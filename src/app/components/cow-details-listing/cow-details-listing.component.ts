import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { CowDetailsModel } from 'src/shared/models/cow-details.model';
import { CowDetailsService } from 'src/shared/services/cow-details.service';

@Component({
  selector: 'app-cow-details-listing',
  templateUrl: './cow-details-listing.component.html',
  styleUrls: ['./cow-details-listing.component.scss']
})
export class CowDetailsListingComponent {
  cowList: CowDetailsModel[] = [];
  filteredCows: CowDetailsModel[] = [];
  tagFilter = new FormControl('');
  statusFilter = new FormControl('');
  filterPen = new FormControl('');
  statusOptions = this.cowService.statusOptionsList;
  penList = this.cowService.penOptionsList;

  constructor(private cowService: CowDetailsService, private router: Router) { }

  ngOnInit(): void {
    this.getFilters();
    this.cowService.cows.subscribe(list => {
      this.cowList = list;
      this.applyFilters();
    });

    this.tagFilter.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe(() => this.applyFilters());
    this.statusFilter.valueChanges.subscribe(() => this.applyFilters());
    this.filterPen.valueChanges.subscribe(() => this.applyFilters());

  }

  resetFilters() {
    this.tagFilter.reset();
    this.statusFilter.reset();
    this.filterPen.reset();
  }

  getFilters() {
    let filterValues = this.cowService.getFilters();
    this.statusFilter.setValue(filterValues.statusValue);
    this.filterPen.setValue(filterValues.penValue);
    this.tagFilter.setValue(filterValues.tagValue);
  }

  applyFilters() {
    const search = this.tagFilter.value?.toLowerCase() || '';
    const status = this.statusFilter.value;
    const pen = this.filterPen.value;
    this.cowService.setFilters({ tagValue: search, statusValue: status, penValue: pen });

    this.filteredCows = this.cowList.filter((cow: any) => {
      if ((!search || cow.earTag?.toLowerCase().includes(search)) &&
        (!status || cow.status === status) &&
        (!pen || cow.pen === pen)) {
        return cow;
      }
    }
    );
    console.log("fil", this.filteredCows);

  }

  viewDetail(cow: any) {
    this.router.navigate(['/detail', cow.earTag]);
  }
}
