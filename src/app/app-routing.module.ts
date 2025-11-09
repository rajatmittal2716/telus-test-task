import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CowDetailsListingComponent } from './components/cow-details-listing/cow-details-listing.component';
import { CowAddComponent } from './components/cow-add/cow-add.component';
import { CowDetailsComponent } from './components/cow-details/cow-details.component';

const routes: Routes = [
  { path: '', component: CowDetailsListingComponent },
  { path: 'add', component: CowAddComponent },
  { path: 'detail/:id', component: CowDetailsComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
