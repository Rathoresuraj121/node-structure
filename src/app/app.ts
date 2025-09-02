import { Component } from '@angular/core';
import { TreeViewComponent } from './components/tree-view/tree-view.component';

@Component({
  selector: 'app-root',
  imports: [TreeViewComponent],
  templateUrl: './app.html',
})
export class App {}
