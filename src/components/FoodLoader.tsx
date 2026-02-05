import carrotImg from "@/assets/loading-carrot.png";
import eggImg from "@/assets/loading-egg.png";
import milkImg from "@/assets/loading-milk.png";
import strawberryImg from "@/assets/loading-strawberry.png";

interface FoodLoaderProps {
  text?: string;
}

const FoodLoader = ({ text = "Loading..." }: FoodLoaderProps) => {
  const foods = [
    { src: carrotImg, alt: "Carrot" },
    { src: eggImg, alt: "Egg" },
    { src: milkImg, alt: "Milk" },
    { src: strawberryImg, alt: "Strawberry" },
  ];

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex items-end gap-2">
        {foods.map((food, index) => (
          <img
            key={food.alt}
            src={food.src}
            alt={food.alt}
            className="w-10 h-10 object-contain animate-food-bounce"
            style={{ animationDelay: `${index * 0.15}s` }}
          />
        ))}
      </div>
      {text && <p className="text-muted-foreground text-sm font-jakarta">{text}</p>}
    </div>
  );
};

export default FoodLoader;
