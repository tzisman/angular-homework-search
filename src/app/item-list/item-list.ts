import { Component, input } from '@angular/core';
import { Item } from '../shared/item';

@Component({
  selector: 'app-item-list',
  imports: [],
  templateUrl: './item-list.html',
  styleUrl: './item-list.scss',
})
export class ItemList {
  item = input.required<Item>();
}
