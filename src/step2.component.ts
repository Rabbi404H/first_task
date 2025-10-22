import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step2',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="next()">
      <label>Email <input type="email" formControlName="email"/></label>
      <label>Password <input type="password" formControlName="password"/></label>
      <label>Date of Birth <input type="date" formControlName="dob"/></label>
      <button type="button" (click)="back()">← Back</button>
      <button type="submit" [disabled]="form.invalid">Next →</button>
    </form>
  `
})
export class Step2Component {
  form: FormGroup;
  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      dob: ['', Validators.required]
    });
    const s = JSON.parse(sessionStorage.getItem('jobForm') || '{}');
    if(s.email) this.form.patchValue({email: s.email});
  }
  back() { this.router.navigate(['/step1']); }
  next() {
    if(this.form.valid){
      const s = JSON.parse(sessionStorage.getItem('jobForm') || '{}');
      sessionStorage.setItem('jobForm', JSON.stringify({...s,...this.form.value}));
      this.router.navigate(['/step3']);
    }
  }
}
