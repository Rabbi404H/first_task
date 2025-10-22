import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { JsonPipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-step3',
  standalone: true,
  imports: [JsonPipe, NgFor, NgIf],
  template: `
    <div>
      <h3>Select Job Tags</h3>
      <label *ngFor="let t of tags">
        <input type="checkbox" [value]="t" (change)="toggleTag($event)" [checked]="selected.includes(t)"/> {{t}}
      </label>
      <div style="margin-top:10px;">
        <button (click)="back()">← Back</button>
        <button (click)="submit()">Finish</button>
      </div>
      <pre *ngIf="summary">{{summary | json}}</pre>

      <!-- Popup message -->
      <div *ngIf="showPopup" class="popup">{{popupMessage}}</div>
    </div>
  `,
  styles: [`
    label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 6px;
      background: #f3f4f6;
      cursor: pointer;
      margin-right: 6px;
      margin-bottom: 6px;
    }
    button {
      padding: 10px 16px;
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      margin-right: 6px;
    }
    pre {
      background: #f1f5f9;
      padding: 12px;
      border-radius: 6px;
      margin-top: 12px;
    }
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
export class Step3Component {
  tags = ['Frontend','Backend','Fullstack','DevOps','UI/UX','Data Science','Mobile','QA'];
  selected: string[] = [];
  summary: any = null;

  // popup variables
  popupMessage: string = '';
  showPopup: boolean = false;

  constructor(private router: Router) {
    const s = JSON.parse(sessionStorage.getItem('jobForm') || '{}');
    if(s.tags) this.selected = s.tags;
  }

  toggleTag(ev: any) {
    const val = ev.target.value;
    if(ev.target.checked) this.selected.push(val);
    else this.selected = this.selected.filter(x => x !== val);
  }

  back() { this.router.navigate(['/step2']); }

  submit() {
    const s = JSON.parse(sessionStorage.getItem('jobForm') || '{}');
    const final = { ...s, tags: this.selected };
    sessionStorage.setItem('jobForm', JSON.stringify(final));
    this.summary = final;

    // show success popup
    this.popupMessage = 'Your account created successfully 🍕🍕🍕🍕';
    this.showPopup = true;

    // hide after 3 seconds
    setTimeout(() => this.showPopup = false, 3000);
  }
}
