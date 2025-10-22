import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <div class="container">
      <h2>3-Step Form</h2>

      <!-- Step 1 -->
      <form *ngIf="step===1" [formGroup]="step1Form" (ngSubmit)="nextStep()">
        <label>First Name <input formControlName="firstName"/></label>
        <label>Last Name <input formControlName="lastName"/></label>
        <div class="gender">
          <label><input type="radio" formControlName="gender" value="male"/> Male</label>
          <label><input type="radio" formControlName="gender" value="female"/> Female</label>
        </div>
        <button type="submit" [disabled]="step1Form.invalid">Next →</button>
      </form>

      <!-- Step 2 -->
      <form *ngIf="step===2" [formGroup]="step2Form" (ngSubmit)="nextStep()">
        <label>Email <input type="email" formControlName="email"/></label>
        <label>Password <input type="password" formControlName="password"/></label>
        <label>Date of Birth <input type="date" formControlName="dob"/></label>
        <div class="buttons">
          <button type="button" (click)="prevStep()">← Back</button>
          <button type="submit" [disabled]="step2Form.invalid">Next →</button>
        </div>
      </form>

      <!-- Step 3 -->
      <div *ngIf="step===3" class="step3">
        <h3>Select Job Tags</h3>
        <label *ngFor="let t of tags">
          <input type="checkbox" [value]="t" (change)="toggleTag($event)" [checked]="selectedTags.includes(t)"/> {{t}}
        </label>
        <div class="buttons">
          <button (click)="prevStep()">← Back</button>
          <button (click)="nextStep()">Next →</button>
        </div>
      </div>

      <!-- Step 4: Summary + Wish -->
      <div *ngIf="step===4" class="summary-step">
        <h3>Account Summary</h3>
        <div class="summary-card">
          <p><strong>First Name:</strong> {{step1Form.value.firstName}}</p>
          <p><strong>Last Name:</strong> {{step1Form.value.lastName}}</p>
          <p><strong>Gender:</strong> {{step1Form.value.gender}}</p>
          <p><strong>Email:</strong> {{step2Form.value.email}}</p>
          <p><strong>Password:</strong> {{step2Form.value.password}}</p>
          <p><strong>Date of Birth:</strong> {{step2Form.value.dob}}</p>
          <p><strong>Selected Jobs:</strong> {{selectedTags.join(', ')}}</p>
        </div>
        <div class="buttons">
          <button (click)="prevStep()">← Back</button>
          <button (click)="submit()">Finish</button>
        </div>

        <!-- Popup message -->
        <div *ngIf="showPopup" class="popup">{{popupMessage}}</div>
      </div>

    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: 50px auto;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      background: #f9f9f9;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    h2 { text-align:center; margin-bottom: 20px; }
    form, .step3, .summary-step { display:flex; flex-direction: column; gap: 12px; }
    label { display:flex; flex-direction: column; font-weight:600; }
    input[type=text], input[type=email], input[type=password], input[type=date] { padding:8px; border:1px solid #ccc; border-radius:6px; font-size:14px; }
    .gender { display:flex; gap:20px; }
    .buttons { display:flex; gap:10px; margin-top:10px; }
    button { padding:10px 16px; background:#2563eb; color:#fff; border:none; border-radius:6px; cursor:pointer; }
    button:disabled { background:#a5b4fc; cursor:not-allowed; }
    .step3 label { display:inline-flex; align-items:center; gap:6px; padding:6px 12px; border-radius:6px; background:#f3f4f6; cursor:pointer; margin-right:6px; margin-bottom:6px; }
    .summary-card { padding:15px; background:#f1f5f9; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.1); display:flex; flex-direction:column; gap:8px; }
    .popup {
      position: fixed;
      top: 20px;
      right: 20px;
      background: #22c55e;
      color: #fff;
      padding: 12px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      font-weight: bold;
      z-index: 999;
      animation: fadein 0.5s, fadeout 0.5s 2.5s;
    }
    @keyframes fadein { from {opacity:0;} to {opacity:1;} }
    @keyframes fadeout { from {opacity:1;} to {opacity:0;} }
  `]
})
export class AppComponent {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
  step = 1;

  step1Form: FormGroup;
  step2Form: FormGroup;

  tags = ['Frontend','Backend','Fullstack','DevOps','UI/UX','Data Science','Mobile','QA'];
  selectedTags: string[] = [];

  popupMessage: string = '';
  showPopup: boolean = false;

  constructor(private fb: FormBuilder){
    this.step1Form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      gender: ['male', Validators.required]
    });
    this.step2Form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      dob: ['', Validators.required]
    });
  }

  nextStep() { this.step++; }
  prevStep() { this.step--; }

  toggleTag(ev:any){
    const val = ev.target.value;
    if(ev.target.checked) this.selectedTags.push(val);
    else this.selectedTags = this.selectedTags.filter(x=>x!==val);
  }

  submit(){
    const finalData = {
      ...this.step1Form.value,
      ...this.step2Form.value,
      tags: this.selectedTags
    };
    sessionStorage.setItem('jobForm', JSON.stringify(finalData));

    // Show wish popup
    this.popupMessage = 'Your account created successfully 🍕🍕🍕🍕';
    this.showPopup = true;
    setTimeout(()=> this.showPopup = false, 3000);
  }
}
