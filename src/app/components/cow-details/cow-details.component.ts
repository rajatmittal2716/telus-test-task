import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CowDetailsModel } from 'src/shared/models/cow-details.model';
import { CowDetailsService } from 'src/shared/services/cow-details.service';

@Component({
  selector: 'app-cow-details',
  templateUrl: './cow-details.component.html',
  styleUrls: ['./cow-details.component.scss']
})
export class CowDetailsComponent {
  cow?: CowDetailsModel;

  constructor(private route: ActivatedRoute, private cowService: CowDetailsService, private router: Router) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cow = this.cowService.getCowByEarTag(id);
      console.log(this.cow);
    }
  }

  goBack() { this.router.navigate(['/']); }
}
