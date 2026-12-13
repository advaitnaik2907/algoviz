import { coreTopics } from "./ds/coreTopics";
import { treeAndGraphTopics } from "./ds/treeAndGraphTopics";
import { advancedTreeTopics } from "./ds/advancedTreeTopics";
import { advancedSystemTopics } from "./ds/advancedSystemTopics";

export const dataStructures = {
  ...coreTopics,
  ...treeAndGraphTopics,
  ...advancedTreeTopics,
  ...advancedSystemTopics,
};

export const dataStructureList = Object.values(dataStructures);

export const FUNDAMENTAL_CATEGORIES = [
  "Arrays & Strings",
  "Linked Lists",
  "Stacks (LIFO)",
  "Queues & Deques (FIFO)",
  "Hashing",
  "Trees (Basic & Binary)",
  "Heaps & Priority Queues",
  "Graphs (Fundamentals)",
];

export const ADVANCED_CATEGORIES = [
  "Self-Balancing Search Trees",
  "String & Prefix Structures",
  "Range Query & Interval Structures",
  "Disjoint & Dynamic Tree Structures",
  "Spatial & Geometric Structures",
  "Probabilistic & System-Design Structures",
  "Advanced Heap Variants",
];
