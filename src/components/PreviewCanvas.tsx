import { bodies } from "@/data/bodies";
import { apparels, ApparelItem } from "@/data/apparels";
import { Button } from "@/components/ui/button";
import { X, RotateCcw, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface PreviewCanvasProps {
  selectedBodyId: string | null;
  appliedApparels: Record<string, string>;
  onRemoveApparel: (category: string) => void;
  onClearAll: () => void;
}

export const PreviewCanvas = ({
  selectedBodyId,
  appliedApparels,
  onRemoveApparel,
  onClearAll,
}: PreviewCanvasProps) => {
  const [virtualTryonImage, setVirtualTryonImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedBody = bodies.find((b) => b.id === selectedBodyId);
  const hasApparels = Object.keys(appliedApparels).length > 0;

  const handleVirtualTryon = async () => {
    if (!selectedBody || !hasApparels) {
      toast.error("Please select a body type and at least one apparel item");
      return;
    }

    setIsGenerating(true);
    toast.info("Creating realistic virtual try-on...");

    try {
      // Convert body image to base64
      const response = await fetch(selectedBody.image);
      const blob = await response.blob();
      const reader = new FileReader();
      
      reader.onloadend = async () => {
        const base64Image = reader.result as string;

        // Get descriptions of all applied apparels
        const appliedItems = Object.values(appliedApparels)
          .map((apparelId) => apparels.find((a) => a.id === apparelId))
          .filter((item): item is ApparelItem => item !== undefined);

        const apparelDescriptions = appliedItems
          .map((item) => item.description)
          .join(", ");

        const apparelNames = appliedItems
          .map((item) => item.label)
          .join(", ");

        // Call edge function for AI virtual try-on
        const { data, error} = await supabase.functions.invoke('virtual-tryon', {
          body: {
            bodyImage: base64Image,
            apparelName: apparelNames,
            apparelDescription: apparelDescriptions,
          },
        });

        if (error) throw error;

        if (data.success && data.image) {
          setVirtualTryonImage(data.image);
          toast.success("Virtual try-on complete!");
        } else {
          throw new Error(data.error || "Failed to generate virtual try-on");
        }
      };

      reader.readAsDataURL(blob);
    } catch (error) {
      console.error('Virtual try-on error:', error);
      toast.error("Failed to generate virtual try-on. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const displayImage = virtualTryonImage || selectedBody?.image;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Preview</h2>
          <p className="text-muted-foreground">
            {hasApparels ? "Click 'Try It On' for realistic preview" : "Select items to try on"}
          </p>
        </div>
        {(selectedBodyId || hasApparels) && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onClearAll();
              setVirtualTryonImage(null);
            }}
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset All
          </Button>
        )}
      </div>

      <Card className="overflow-hidden bg-gradient-to-b from-muted/30 to-muted/50">
        <div className="relative aspect-[3/4] flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background">
          {!selectedBody ? (
            <div className="text-center p-8">
              <p className="text-muted-foreground text-lg">
                Select a body type to start styling
              </p>
            </div>
          ) : (
            <img
              src={displayImage}
              alt={selectedBody.label}
              className="absolute inset-0 w-full h-full object-contain"
            />
          )}
        </div>
      </Card>

      {/* Try It On Button */}
      {hasApparels && selectedBody && (
        <Button
          onClick={handleVirtualTryon}
          disabled={isGenerating}
          className="w-full gap-2"
          size="lg"
        >
          <Sparkles className="w-5 h-5" />
          {isGenerating ? "Creating realistic try-on..." : "Try It On - AI Powered"}
        </Button>
      )}

      {/* Applied items list */}
      {hasApparels && (
        <div className="space-y-2">
          <h3 className="font-semibold text-sm">Selected Items:</h3>
          <div className="space-y-2">
            {Object.entries(appliedApparels).map(([category, apparelId]) => {
              const item = apparels.find((a) => a.id === apparelId);
              if (!item) return null;

              return (
                <div
                  key={category}
                  className="flex items-center justify-between bg-muted/50 rounded-lg p-2"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-10 h-10 object-contain bg-background rounded"
                    />
                    <div>
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {category}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      onRemoveApparel(category);
                      setVirtualTryonImage(null);
                    }}
                    className="h-8 w-8 p-0"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
