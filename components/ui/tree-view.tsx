"use client"

/**
 * [INPUT]: react-accessible-treeview (TreeView core, flattenTree),
 *          lucide-react (ChevronRight, File, Folder, FolderOpen),
 *          @/lib/utils (cn)
 * [OUTPUT]: TreeView wrapper, TreeViewItem node renderer, flattenTree re-export
 * [POS]: components/ui hierarchical tree atom, wraps react-accessible-treeview
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import AccessibleTreeView, {
  flattenTree,
  type ITreeViewProps,
} from "react-accessible-treeview"
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  TreeView                                                          */
/* ------------------------------------------------------------------ */

interface TreeViewProps
  extends Omit<ITreeViewProps, "nodeRenderer"> {
  nodeRenderer: ITreeViewProps["nodeRenderer"]
  className?: string
}

function TreeView({ className, ...props }: TreeViewProps) {
  return (
    <div
      data-slot="tree-view"
      className={cn("text-sm", className)}
    >
      <AccessibleTreeView {...props} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  TreeViewItem                                                      */
/* ------------------------------------------------------------------ */

interface TreeViewItemProps {
  isExpanded: boolean
  isBranch: boolean
  isSelected: boolean
  level: number
  name: string
  isEditing?: boolean
  xPadding?: number
  className?: string
}

function TreeViewItem({
  isExpanded,
  isBranch,
  isSelected,
  level,
  name,
  isEditing = false,
  xPadding = 16,
  className,
}: TreeViewItemProps) {
  return (
    <div
      data-slot="tree-view-item"
      data-selected={isSelected}
      className={cn(
        "flex items-center gap-1.5 rounded-md px-2 py-1 cursor-pointer select-none",
        "hover:bg-accent hover:text-accent-foreground",
        isSelected && "bg-accent text-accent-foreground",
        className
      )}
      style={{ paddingLeft: `${(level - 1) * xPadding}px` }}
    >
      {/* branch chevron */}
      {isBranch ? (
        <ChevronRightIcon
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-150",
            isExpanded && "rotate-90"
          )}
        />
      ) : (
        <span className="inline-block size-4 shrink-0" />
      )}

      {/* icon */}
      {isBranch ? (
        isExpanded ? (
          <FolderOpenIcon className="size-4 shrink-0 text-muted-foreground" />
        ) : (
          <FolderIcon className="size-4 shrink-0 text-muted-foreground" />
        )
      ) : (
        <FileIcon className="size-4 shrink-0 text-muted-foreground" />
      )}

      {/* label or inline edit input */}
      {isEditing ? (
        <input
          type="text"
          defaultValue={name}
          autoFocus
          className="h-6 flex-1 rounded border border-input bg-background px-1 text-sm outline-none focus-visible:ring-1 focus-visible:ring-ring"
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <span className="truncate">{name}</span>
      )}
    </div>
  )
}

export { TreeView, TreeViewItem, flattenTree }
export type { TreeViewProps, TreeViewItemProps }
