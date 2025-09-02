import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { TreeNode } from "../../models/tree-node.model";
import { MenuService } from "../../services/menu.service";
import { TreeChildrenComponent } from "../tree-children/tree-children.component";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: "app-tree-view",
  standalone: true,
  imports: [CommonModule, TreeChildrenComponent,MatProgressSpinnerModule ],
  templateUrl: "./tree-view.component.html",
})
export class TreeViewComponent implements OnInit {
  private readonly menuService = inject(MenuService);

  treeData: TreeNode[] = [];
  selectedId: number | null = null;
  loading: boolean = false;

  ngOnInit(): void {
    this.getData();
  }
  async getData() {
    this.loading = true;
    try {
      const data = await this.menuService.getMenuData();
      if (data.status) {
        this.treeData = this.menuService.buildTree(data.data ?? []);
      }
    } catch (error) {
      console.error("Error fetching menu data:", error);
    } finally {
      this.loading = false;
    }
  }

  toggleNode(node: TreeNode): void {
    node.expanded = !node.expanded;
  }

  selectNode(node: TreeNode): void {
    this.selectedId = node.id;
  }

  onChildSelect(node: TreeNode): void {
    this.selectedId = node.id;
  }
}
