# File Explorer – React & TypeScript

A simple, recursive File Explorer component built using **React and TypeScript** as part of the [GreatFrontEnd](https://www.greatfrontend.com/) frontend coding challenges.

## Features

- **Recursive Rendering:** Supports deeply nested files and directories.
- **Expand/Collapse:** Toggle individual directories to show or hide their contents.
- **Alphabetical Sorting:** Sorts files and directories alphabetically, with directories displayed first.
- **Independent State:** Each directory maintains its own expansion state using React's `useState`.
- **TypeScript Support:** Uses recursive, readonly types for type-safe file structures.
- **Minimal Styling:** Simple UI with indentation to represent directory hierarchy.

## Tech Stack

- React
- TypeScript
- CSS (minimal inline styling)

## Data Structure

The component accepts a hierarchical array of files and directories.

```tsx
type FileData = Readonly<{
  id: number;
  name: string;
  children?: ReadonlyArray<FileData>;
}>;
```

Example:

```tsx
const data = [
  {
    id: 1,
    name: "src",
    children: [
      {
        id: 2,
        name: "components",
        children: [
          { id: 3, name: "Button.tsx" },
          { id: 4, name: "Header.tsx" },
        ],
      },
      { id: 5, name: "App.tsx" },
    ],
  },
  {
    id: 6,
    name: "public",
    children: [],
  },
  {
    id: 7,
    name: "package.json",
  },
];
```

## Usage

Pass the hierarchical data to the `FileExplorer` component.

```tsx
import FileExplorer from "./FileExplorer";

function App() {
  return <FileExplorer data={data} />;
}
```

A node with a `children` property is treated as a directory, including empty directories. Nodes without `children` are treated as files.

## Implementation Approach

The solution uses **recursive component composition**.

1. Separate directories from files.
2. Sort each group alphabetically.
3. Render directories before files.
4. Maintain local expansion state for each directory.
5. Recursively render child nodes when a directory is expanded.

## Complexity Analysis

Let `N` be the total number of nodes and `H` the maximum nesting depth.

- **Sorting:** O(N log N) worst case.
- **Tree Traversal:** O(N) for a fully expanded tree, excluding sorting.
- **Recursion Stack:** O(H).
- **Expansion State:** O(1) per mounted directory.

## Key Learnings

- Recursive React component design.
- Rendering hierarchical data structures.
- Managing independent state across recursive components.
- Sorting and transforming nested datasets.
- Handling edge cases such as empty directories.

## Challenge Reference

[GreatFrontEnd – File Explorer](https://www.greatfrontend.com/questions/user-interface/file-explorer)

Built as part of frontend machine-coding and interview preparation.
