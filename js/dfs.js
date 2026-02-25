const graph = {
  'A': ['B', 'C'],
  'B': ['D', 'E'],
  'C': ['F'],
  'D': [],
  'E': ['F'],
  'F': []
};

/**
 * Recursive Depth First Search
 * @param {string} node - The current node being visited
 * @param {Object} graph - The adjacency list representing the graph
 * @param {Set} visited - A set to track visited nodes (prevents infinite loops)
 */
function recursiveDFS(node, graph, visited = new Set()) {
  // 1. Base Case: If we've seen this node, stop
  if (visited.has(node)) return;

  // 2. Mark the node as visited and "process" it
  console.log(`Visiting: ${node}`);
  visited.add(node);

  // 3. Visit all neighbors recursively
  for (const neighbor of graph[node]) {
    recursiveDFS(neighbor, graph, visited);
  }
}

// Start the search at node 'A'
recursiveDFS('A', graph);
