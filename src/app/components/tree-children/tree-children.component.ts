import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { TreeNode } from '../../models/tree-node.model';

@Component({
  standalone: true,
  selector: 'app-tree-children',
  templateUrl: './tree-children.component.html',
  imports: [CommonModule],
})
export class TreeChildrenComponent {
  select = output<TreeNode>();

  nodes = input<TreeNode[]>([]);
  selectedId = input<number | null>(null);

  toggleNode(node: TreeNode): void {
    node.expanded = !node.expanded;
  }
}
