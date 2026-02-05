import { getDepartmentsForIngredients, storeTypeToDepartments } from "@/data/departmentsMapping";
import { GroceryStore } from "@/types/groceryStore";

export interface CoverageResult {
  coverageScore: number; // percentage 0-100
  coveredItems: number;
  totalItems: number;
  coveredDepartments: string[];
  missingDepartments: string[];
}

// Calculate how well a store covers the needed items
export const calculateStoreCoverage = (
  store: GroceryStore,
  missingItems: string[]
): CoverageResult => {
  // Get departments needed for missing items
  const neededDepartments = getDepartmentsForIngredients(missingItems);
  const totalItems = missingItems.length;
  
  // Determine what departments this store likely has based on its type
  const storeTypes = store.types || [];
  const storeDepartments = new Set<string>();
  
  storeTypes.forEach(type => {
    const depts = storeTypeToDepartments[type.toLowerCase()];
    if (depts) {
      depts.forEach(dept => storeDepartments.add(dept));
    }
  });
  
  // If no specific types matched, assume it's a general grocery store
  if (storeDepartments.size === 0) {
    storeTypeToDepartments["grocery_store"].forEach(dept => storeDepartments.add(dept));
  }
  
  // Calculate coverage
  let coveredItems = 0;
  const coveredDepartments: string[] = [];
  const missingDepartments: string[] = [];
  
  neededDepartments.forEach((items, department) => {
    if (storeDepartments.has(department)) {
      coveredItems += items.length;
      if (!coveredDepartments.includes(department)) {
        coveredDepartments.push(department);
      }
    } else {
      if (!missingDepartments.includes(department)) {
        missingDepartments.push(department);
      }
    }
  });
  
  const coverageScore = totalItems > 0 ? Math.round((coveredItems / totalItems) * 100) : 0;
  
  return {
    coverageScore,
    coveredItems,
    totalItems,
    coveredDepartments: coveredDepartments.sort(),
    missingDepartments: missingDepartments.sort()
  };
};

// Sort stores by coverage score first, then by distance
export const sortStoresByCoverage = (
  stores: GroceryStore[],
  missingItems: string[]
): GroceryStore[] => {
  const storesWithCoverage = stores.map(store => {
    const coverage = calculateStoreCoverage(store, missingItems);
    return {
      ...store,
      coverageScore: coverage.coverageScore,
      coveredDepartments: coverage.coveredDepartments
    };
  });
  
  // Sort by coverage score (desc), then by distance (asc)
  return storesWithCoverage.sort((a, b) => {
    if (b.coverageScore! !== a.coverageScore!) {
      return b.coverageScore! - a.coverageScore!;
    }
    return a.distance - b.distance;
  });
};
