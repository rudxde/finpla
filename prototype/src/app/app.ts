import { Component } from '@angular/core';
import { ShellComponent } from './shared/shell.component';

@Component({
  selector: 'app-root',
  imports: [ShellComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
