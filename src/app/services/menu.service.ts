import { inject, Injectable } from "@angular/core";
import { BehaviorSubject, firstValueFrom } from "rxjs";
import { ApiMenuItem, MenuResponse, TreeNode } from "../models/tree-node.model";
import { HttpService } from "./http.service";

@Injectable({ providedIn: "root" })
export class MenuService {
  private readonly http = inject(HttpService);
  private readonly loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  async getMenuData() {
    return firstValueFrom(
      this.http.get<MenuResponse>("MenuMasters/GetMenuMasterList/173/98/145")
    );
  }

  buildTree(flatList: ApiMenuItem[]): TreeNode[] {
    const nodeMap = new Map<number, TreeNode>();
    const roots: TreeNode[] = [];

    const getOrCreateNode = (item: ApiMenuItem): TreeNode => {
      if (!nodeMap.has(item.id)) {
        nodeMap.set(item.id, {
          id: item.id,
          name: item.name,
          refMenuId: item.refMenuId ?? null,
          orderNum: item.orderNum ?? null,
          children: [],
        });
      }
      const node = nodeMap.get(item.id)!;
      node.name = item.name;
      node.refMenuId = item.refMenuId ?? null;
      node.orderNum = item.orderNum ?? null;
      return node;
    };

    for (const item of flatList) {
      const node = getOrCreateNode(item);
      if (item.refMenuId == null) {
        roots.push(node);
      } else {
        const parent =
          nodeMap.get(item.refMenuId) ??
          getOrCreateNode({ id: item.refMenuId, name: "", refMenuId: null });
        parent?.children?.push(node);
      }
    }

    const comparator = (a: TreeNode, b: TreeNode) => {
      if (a.orderNum == null && b.orderNum == null) return 0;
      if (a.orderNum == null) return -1;
      if (b.orderNum == null) return 1;
      return a.orderNum - b.orderNum;
    };

    const sortChildren = (nodes: TreeNode[]) => {
      nodes.sort(comparator);
      for (const n of nodes) {
        if (n.children?.length) sortChildren(n.children);
      }
    };

    sortChildren(roots);
    return roots;
  }
}
