import { apparels, ApparelItem } from "@/data/apparels";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface ApparelCatalogProps {
  selectedBodyId: string | null;
  appliedApparels: Record<string, string>;
  onApparelSelect: (apparel: ApparelItem) => void;
}

export const ApparelCatalog = ({
  selectedBodyId,
  appliedApparels,
  onApparelSelect,
}: ApparelCatalogProps) => {
  const categories = {
    top: "Tops",
    bottom: "Bottoms",
    outerwear: "Outerwear",
  };

  const isSelected = (apparelId: string) => {
    return Object.values(appliedApparels).includes(apparelId);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold mb-2">Apparel Catalog</h2>
        <p className="text-muted-foreground">
          {selectedBodyId
            ? "Click to try on items"
            : "Select a body type first"}
        </p>
      </div>

      <Tabs defaultValue="top" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          {Object.entries(categories).map(([key, label]) => (
            <TabsTrigger key={key} value={key} className="capitalize">
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(categories).map(([category, label]) => (
          <TabsContent key={category} value={category} className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {apparels
                .filter((item) => item.category === category)
                .map((apparel) => (
                  <Card
                    key={apparel.id}
                    className="overflow-hidden transition-all hover:shadow-lg"
                  >
                    <div className="aspect-square bg-muted flex items-center justify-center p-6 relative">
                      <img
                        src={apparel.image}
                        alt={apparel.label}
                        className="h-full w-auto object-contain"
                      />
                      {isSelected(apparel.id) && (
                        <Badge className="absolute top-2 right-2 gap-1">
                          <Check className="w-3 h-3" />
                          Applied
                        </Badge>
                      )}
                    </div>
                    <div className="p-4 space-y-3">
                      <div>
                        <h3 className="font-semibold">{apparel.label}</h3>
                        <p className="text-sm text-primary font-medium">
                          {apparel.price}
                        </p>
                      </div>
                      <Button
                        className="w-full"
                        onClick={() => onApparelSelect(apparel)}
                        disabled={!selectedBodyId}
                        variant={isSelected(apparel.id) ? "secondary" : "default"}
                      >
                        {isSelected(apparel.id) ? "Replace" : "Try On"}
                      </Button>
                    </div>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};
