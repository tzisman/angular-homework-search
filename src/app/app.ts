import { Component, signal } from '@angular/core';

import { List } from './list/list';
import { Item } from './shared/item';
import { Autocomplete } from "./autocomplete/autocomplete";

@Component({
  selector: 'app-root',
  imports: [Autocomplete],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('lesson_3');

  colors:Item[] = [
    new Item('Red'),
    new Item('Green'),
    new Item('Blue'),
  ];

  countries:Item[] = [
    new Item('USA'),
    new Item('Germany'),
    new Item('France'),
  ];
}
