import { Component } from '@angular/core';

@Component({
  selector: 'app-user-item',
  standalone: true,
  templateUrl: './user-item.html',
  styleUrl: './user-item.css'
})
export class UserItemComponent {
  name: string; // 1. Dichiari la proprietà

  constructor() {
    this.name = 'Felipe'; // 2. Assegni il valore
  }
}