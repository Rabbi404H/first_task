import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step1',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="next()">
      <label>First Name <input formControlName="firstName"/></label>
      <label>Last Name <input formControlName="lastName"/></label>
      <div>
        <label><input type="radio" formControlName="gender" value="male"/> Male</label>
        <label><input type="radio" formControlName="gender" value="female"/> Female</label>
      </div>
      <button type="submit" [disabled]="form.invalid">Next →</button>
    </form>
  `
})
export class Step1Component {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      gender: ['male', Validators.required]
    });
  }
  next() {
    if (this.form.valid) {
      const s = JSON.parse(sessionStorage.getItem('jobForm') || '{}');
      sessionStorage.setItem('jobForm', JSON.stringify({...s, ...this.form.value}));
      this.router.navigate(['/step2']);
    }
  }
}
