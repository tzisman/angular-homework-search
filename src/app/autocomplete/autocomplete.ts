import { Component, input } from '@angular/core';
import { List } from '../list/list';
import { Item } from '../shared/item';
import { Input } from '../input/input';

@Component({
  selector: 'app-autocomplete',
  imports: [List, Input],
  templateUrl: './autocomplete.html',
  styleUrl: './autocomplete.scss',
})
export class Autocomplete {
    name = input.required<string>();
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
