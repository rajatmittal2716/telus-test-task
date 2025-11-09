import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CowDetailsService } from 'src/shared/services/cow-details.service';
import { FormlyFieldConfig } from '@ngx-formly/core';
@Component({
  selector: 'app-cow-add',
  templateUrl: './cow-add.component.html',
  styleUrls: ['./cow-add.component.scss']
})
export class CowAddComponent {
  //  form = this.formBuilder.group({
  //     earTag: ['EAR-' + Date.now().toString(), Validators.required,],
  //     sex: ['', Validators.required],
  //     pen: ['', Validators.required],
  //     status: ['Active', Validators.required],
  //     weight: [null, Validators.min(1)]
  //   });

  //   sexList = ['Male', 'Female'];
  //   penList = ['Pen 1', 'Pen 2', 'Pen 3', 'Pen 4'];
  //   statusList = ['Active', 'In Treatment', 'Deceased']

  form = new FormGroup({});
  model: any = {
    events: [
      {
        date: '',
        description: '',
      },
    ],
  };

  fields: FormlyFieldConfig[] = [
    {
      wrappers: ['panel'],
      fieldGroup: [
        {
          key: 'earTag',
          type: 'input',
          defaultValue: 'EAR-' + Date.now().toString(),
          templateOptions: {
            label: "Tag Number",
            placeholder: 'Enter cow tag number',
            required: true,
            disabled: true,
          },
        },
        {
          key: 'sex',
          type: 'select',
          templateOptions: {
            label: 'Sex',
            required: true,
            options: this.cowService.genderOptionsList,
          },
        },
        {
          key: 'pen',
          type: 'select',
          templateOptions: {
            label: 'Pen',
            required: true,
            options: this.cowService.penOptionsList,
          },
        },
        {
          key: 'status',
          type: 'select',
          defaultValue: 'Active',
          templateOptions: {
            label: 'Status',
            required: true,
            options: this.cowService.statusOptionsList,
          },
        },
        {
          key: 'weight',
          type: 'input',
          templateOptions: {
            type: 'number',
            label: "Weight",
            placeholder: 'Enter cow weight',
            min: 0,
            attributes: {
              onKeyPress: "if (event.key === '-' || event.key === '+' || event.key === 'e') event.preventDefault();"
            }
          },
        },
      ],
    },
    {
      key: 'events',
      wrappers: ['panel'],
      templateOptions: { label: 'Basic Information' },
      fieldGroup: [
        {
          key: '0',
          fieldGroup: [
            {
              key: 'date',
              type: 'datepicker',
              templateOptions: {
                label: 'Last Event Date',
                placeholder: 'Select date',
              },
            },
            {
              key: 'description',
              type: 'textarea',
              templateOptions: {
                label: 'Description',
                placeholder: 'Enter description about the cow',
                rows: 3,
              },
            },
          ],
        },
      ],
    }
  ];

  constructor(private formBuilder: FormBuilder, private cowService: CowDetailsService, private router: Router) { }

  ngOnInit() {

  }
  onSubmit() {
    if (this.form.valid) {
      this.cowService.addCow(this.model);
      this.router.navigate(['/']);
    }
  }
  cancel() {
    this.router.navigate(['/'])
  }
}
