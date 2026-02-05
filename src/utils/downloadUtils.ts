import jsPDF from "jspdf";
import { Recipe } from "@/data/recipesData";

interface MealPlan {
  [day: string]: {
    breakfast?: Recipe[];
    lunch?: Recipe[];
    dinner?: Recipe[];
  };
}

interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEAL_TYPES = ["breakfast", "lunch", "dinner"] as const;

export const downloadMealPlanPDF = (mealPlan: MealPlan) => {
  const doc = new jsPDF();
  let yPosition = 20;

  // Title
  doc.setFontSize(20);
  doc.text("Weekly Meal Plan", 105, yPosition, { align: "center" });
  yPosition += 15;

  doc.setFontSize(10);

  DAYS.forEach(day => {
    // Check if we need a new page
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }

    // Day header
    doc.setFontSize(14);
    doc.setFont(undefined, "bold");
    doc.text(day, 20, yPosition);
    yPosition += 8;
    doc.setFont(undefined, "normal");
    doc.setFontSize(10);

    // Meals
    MEAL_TYPES.forEach(mealType => {
      const meals = mealPlan[day]?.[mealType] as Recipe[] || [];
      if (meals.length > 0) {
        doc.setFont(undefined, "bold");
        doc.text(`${mealType.charAt(0).toUpperCase() + mealType.slice(1)}:`, 25, yPosition);
        doc.setFont(undefined, "normal");
        yPosition += 5;

        meals.forEach(meal => {
          doc.text(`• ${meal.title} (${meal.cookingTime} min)`, 30, yPosition);
          yPosition += 5;
        });
        yPosition += 2;
      }
    });

    // Ingredients for the day
    const allMeals: Recipe[] = [];
    MEAL_TYPES.forEach(mealType => {
      const meals = mealPlan[day]?.[mealType] as Recipe[] || [];
      allMeals.push(...meals);
    });

    if (allMeals.length > 0) {
      const allIngredients = Array.from(new Set(allMeals.flatMap(m => m.ingredients)));
      
      if (yPosition + (allIngredients.length * 5) > 280) {
        doc.addPage();
        yPosition = 20;
      }

      doc.setFont(undefined, "italic");
      doc.text("Ingredients needed:", 25, yPosition);
      doc.setFont(undefined, "normal");
      yPosition += 5;

      allIngredients.forEach(ing => {
        if (yPosition > 280) {
          doc.addPage();
          yPosition = 20;
        }
        doc.text(`  - ${ing}`, 30, yPosition);
        yPosition += 4;
      });
    }

    yPosition += 10;
  });

  doc.save("meal-plan.pdf");
};

export const downloadShoppingListPDF = (shoppingList: ShoppingItem[]) => {
  const doc = new jsPDF();
  let yPosition = 20;

  // Title
  doc.setFontSize(20);
  doc.text("Shopping List", 105, yPosition, { align: "center" });
  yPosition += 15;

  doc.setFontSize(10);

  // Group by category
  const categories = Array.from(new Set(shoppingList.map(item => item.category)));
  
  categories.forEach(category => {
    const items = shoppingList.filter(item => item.category === category);
    
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }

    // Category header
    doc.setFontSize(14);
    doc.setFont(undefined, "bold");
    doc.text(category, 20, yPosition);
    yPosition += 8;
    doc.setFont(undefined, "normal");
    doc.setFontSize(10);

    // Items
    items.forEach(item => {
      if (yPosition > 280) {
        doc.addPage();
        yPosition = 20;
      }
      
      // Checkbox
      doc.rect(25, yPosition - 3, 3, 3);
      doc.text(item.name, 32, yPosition);
      yPosition += 6;
    });

    yPosition += 5;
  });

  doc.save("shopping-list.pdf");
};