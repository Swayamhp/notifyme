export interface ElementSnapshot {
  selector: string;
  text: string;
  tag?: string;
  className?: string;
  parentSelector?: string;
  element_id?: string;
  fullElement?: string;
  fullParentEle?: string;
}

export type ChangeType = "ADDED" | "REMOVED" | "MODIFIED";

export interface ElementChange {
  selector: string;
  oldText: string | null;
  newText: string | null;
  type: ChangeType;
  timestamp: Date;
}

export function compareElement(
  previous: ElementSnapshot | null,
  current: ElementSnapshot
): ElementChange | null {

  // New element added
  if (!previous) {
    return {
      selector: current.selector,
      oldText: null,
      newText: current.text,
      type: "ADDED",
      timestamp: new Date()
    };
  }

  // Text changed
  if (previous.text !== current.text) {
    return {
      selector: current.selector,
      oldText: previous.text,
      newText: current.text,
      type: "MODIFIED",
      timestamp: new Date()
    };
  }

  // No change
  return null;
}
export function compareElementLists(
  previousList: ElementSnapshot[],
  currentList: ElementSnapshot[]
): ElementChange[] {

  const changes: ElementChange[] = [];

  // Convert previous list to Map for fast lookup
  const previousMap = new Map<string, ElementSnapshot>();

  for (const element of previousList) {
    previousMap.set(element.selector, element);
  }

  // Track current selectors
  const currentSelectors = new Set<string>();

  for (const current of currentList) {

    currentSelectors.add(current.selector);

    const previous = previousMap.get(current.selector);

    // Added
    if (!previous) {
      changes.push({
        selector: current.selector,
        oldText: null,
        newText: current.text,
        type: "ADDED",
        timestamp: new Date()
      });
    }

    // Modified
    else if (previous.text !== current.text) {
      changes.push({
        selector: current.selector,
        oldText: previous.text,
        newText: current.text,
        type: "MODIFIED",
        timestamp: new Date()
      });
    }
  }

  // Removed elements
  for (const previous of previousList) {
    if (!currentSelectors.has(previous.selector)) {
      changes.push({
        selector: previous.selector,
        oldText: previous.text,
        newText: null,
        type: "REMOVED",
        timestamp: new Date()
      });
    }
  }

  return changes;
}


