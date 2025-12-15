import { Card, CardContent } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RecipeCardProps {
  id: number;
  title: string;
  image: string;
  ingredients: string[];
  cookingTime: string;
}

export const RecipeCard = ({ id, title, image, ingredients, cookingTime }: RecipeCardProps) => {
  const navigate = useNavigate();
  
  return (
    <Card 
      className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer hover:scale-105 transition-transform"
      onClick={() => navigate(`/recipe/${id}`)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-primary text-display line-clamp-2">
          {title}
        </h3>
        
        <div className="space-y-2">
          <p className="text-sm font-semibold text-muted-foreground">Ingredients:</p>
          <ul className="text-sm text-foreground space-y-1">
            {ingredients.slice(0, 3).map((ingredient, index) => (
              <li key={index} className="line-clamp-1">• {ingredient}</li>
            ))}
            {ingredients.length > 3 && (
              <li className="text-muted-foreground">+ {ingredients.length - 3} more</li>
            )}
          </ul>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2 border-t">
          <Clock className="w-4 h-4" />
          <span>{cookingTime}</span>
        </div>
      </CardContent>
    </Card>
  );
};
