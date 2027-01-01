import * as React from 'react';
import styles from './DataDisplay.module.css';

export interface TreeNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: TreeNode[];
}

export interface TreeViewProps {
  nodes: TreeNode[];
  selectedId?: string;
  onSelect?: (node: TreeNode) => void;
  defaultExpanded?: string[];
  className?: string;
}

export function TreeView({
  nodes,
  selectedId,
  onSelect,
  defaultExpanded = [],
  className,
}: TreeViewProps) {
  const [expanded, setExpanded] = React.useState<Set<string>>(() => new Set(defaultExpanded));
  const [focusedId, setFocusedId] = React.useState<string | null>(selectedId ?? nodes[0]?.id ?? null);
  const itemRefs = React.useRef<Map<string, HTMLLIElement>>(new Map());

  const flatVisible = React.useMemo(() => {
    const out: Array<{ node: TreeNode; parentId: string | null }> = [];
    const walk = (list: TreeNode[], parentId: string | null) => {
      for (const n of list) {
        out.push({ node: n, parentId });
        if (n.children?.length && expanded.has(n.id)) {
          walk(n.children, n.id);
        }
      }
    };
    walk(nodes, null);
    return out;
  }, [nodes, expanded]);

  const activeFocusId =
    focusedId && flatVisible.some((entry) => entry.node.id === focusedId)
      ? focusedId
      : flatVisible[0]?.node.id ?? null;

  const focusNode = (id: string) => {
    setFocusedId(id);
    requestAnimationFrame(() => itemRefs.current.get(id)?.focus());
  };

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLLIElement>, node: TreeNode) => {
    const idx = flatVisible.findIndex((entry) => entry.node.id === node.id);
    if (idx === -1) return;
    const hasChildren = Boolean(node.children?.length);
    const isOpen = expanded.has(node.id);
    const hasModifier = e.altKey || e.metaKey || e.ctrlKey;

    switch (e.key) {
      case 'ArrowDown': {
        if (hasModifier) return;
        e.preventDefault();
        const next = flatVisible[idx + 1];
        if (next) focusNode(next.node.id);
        break;
      }
      case 'ArrowUp': {
        if (hasModifier) return;
        e.preventDefault();
        const prev = flatVisible[idx - 1];
        if (prev) focusNode(prev.node.id);
        break;
      }
      case 'ArrowRight': {
        if (hasModifier) return;
        e.preventDefault();
        if (hasChildren && !isOpen) {
          toggle(node.id);
        } else if (hasChildren && isOpen && node.children?.[0]) {
          focusNode(node.children[0].id);
        }
        break;
      }
      case 'ArrowLeft': {
        if (hasModifier) return;
        e.preventDefault();
        if (hasChildren && isOpen) {
          toggle(node.id);
        } else {
          const parentId = flatVisible[idx].parentId;
          if (parentId) focusNode(parentId);
        }
        break;
      }
      case 'Home': {
        e.preventDefault();
        if (flatVisible[0]) focusNode(flatVisible[0].node.id);
        break;
      }
      case 'End': {
        e.preventDefault();
        const last = flatVisible[flatVisible.length - 1];
        if (last) focusNode(last.node.id);
        break;
      }
      case 'Enter':
      case ' ': {
        e.preventDefault();
        onSelect?.(node);
        break;
      }
    }
  };

  const renderNodes = (list: TreeNode[], depth: number) => (
    <ul role={depth === 0 ? 'tree' : 'group'} className={styles.treeList}>
      {list.map((node) => {
        const hasChildren = Boolean(node.children?.length);
        const isOpen = expanded.has(node.id);
        const isFocusable = node.id === activeFocusId;
        return (
          <li
            key={node.id}
            ref={(el) => {
              if (el) itemRefs.current.set(node.id, el);
              else itemRefs.current.delete(node.id);
            }}
            role="treeitem"
            tabIndex={isFocusable ? 0 : -1}
            aria-label={node.label}
            aria-expanded={hasChildren ? isOpen : undefined}
            aria-selected={selectedId === node.id}
            data-selected={selectedId === node.id ? '' : undefined}
            className={styles.treeItem}
            onFocus={(e) => {
              e.stopPropagation();
              setFocusedId(node.id);
            }}
            onKeyDown={(e) => {
              e.stopPropagation();
              handleKeyDown(e, node);
            }}
            onClick={(e) => {
              e.stopPropagation();
              setFocusedId(node.id);
              onSelect?.(node);
            }}
          >
            <div className={styles.treeRow} style={{ paddingInlineStart: 10 + depth * 16 }}>
              <span
                style={{ width: 14, textAlign: 'center', opacity: 0.6 }}
                aria-hidden="true"
                onClick={(e) => {
                  if (!hasChildren) return;
                  e.stopPropagation();
                  setFocusedId(node.id);
                  toggle(node.id);
                }}
              >
                {hasChildren ? (isOpen ? '▾' : '▸') : '·'}
              </span>
              {node.icon}
              <span>{node.label}</span>
            </div>
            {hasChildren && isOpen && renderNodes(node.children!, depth + 1)}
          </li>
        );
      })}
    </ul>
  );

  return <div className={className}>{renderNodes(nodes, 0)}</div>;
}
