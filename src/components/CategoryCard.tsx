interface CategoryCardProps {
  image: string;
  title: string;
  onClick?: () => void;
}

export const CategoryCard = ({ image, title, onClick }: CategoryCardProps) => {
  return (
    <div 
      onClick={onClick}
      className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
    >
      <img 
        src={image} 
        alt={title}
        className="w-full aspect-square object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-muted/95 p-4 border-t-4 border-primary">
        <h3 className="text-display text-xl font-bold text-primary text-center">
          {title}
        </h3>
      </div>
    </div>
  );
};
