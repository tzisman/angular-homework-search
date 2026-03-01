import { Component, input, output } from '@angular/core';


import { Item } from '../shared/item';
import { required } from '@angular/forms/signals';
import { ItemList } from '../item-list/item-list';

@Component({
  selector: 'app-list',
  imports: [ItemList],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List {
  // items: Item[] = [
  //   new Item('Item 1'),
  //   new Item('Item 2'),
  //   new Item('Item 3'), 
  // ];

  items = input.required<Item[]>();

}
