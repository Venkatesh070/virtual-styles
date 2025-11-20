import { bodies, BodyType } from "@/data/bodies";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface BodySelectorProps {
  selectedBodyId: string | null;
  onBodySelect: (bodyId: string) => void;
}

export const BodySelector = ({ selectedBodyId, onBodySelect }: BodySelectorProps) => {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold mb-2">Select Body Type</h2>
        <p className="text-muted-foreground">Choose your body type - Male or Female</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {bodies.map((body: BodyType) => (
          <Card
            key={body.id}
            className={cn(
              "cursor-pointer overflow-hidden transition-all hover:scale-105 hover:shadow-lg",
              selectedBodyId === body.id && "ring-2 ring-primary shadow-lg scale-105"
            )}
            onClick={() => onBodySelect(body.id)}
          >
            <div className="aspect-[3/4] bg-muted flex items-center justify-center p-2 relative">
              <img
                src={body.image}
                alt={body.label}
                className="h-full w-auto object-contain"
              />
              <Badge 
                variant={body.gender === "male" ? "default" : "secondary"}
                className="absolute top-2 right-2"
              >
                {body.gender === "male" ? "♂" : "♀"}
              </Badge>
            </div>
            <div className="p-3 text-center bg-card">
              <h3 className="font-semibold text-sm">{body.label}</h3>
              <p className="text-xs text-muted-foreground">{body.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
