import { useState } from "react";
import { BodySelector } from "@/components/BodySelector";
import { PreviewCanvas } from "@/components/PreviewCanvas";
import { ApparelCatalog } from "@/components/ApparelCatalog";
import { ApparelItem } from "@/data/apparels";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";

const Index = () => {
  const [selectedBodyId, setSelectedBodyId] = useState<string | null>(null);
  const [appliedApparels, setAppliedApparels] = useState<Record<string, string>>({});

  const handleBodySelect = (bodyId: string) => {
    setSelectedBodyId(bodyId);
    // Clear applied apparels when changing body type
    setAppliedApparels({});
    toast.success("Body type selected", {
      description: "Now choose apparel items to try on",
    });
  };

  const handleApparelSelect = (apparel: ApparelItem) => {
    setAppliedApparels((prev) => ({
      ...prev,
      [apparel.category]: apparel.id,
    }));
    toast.success(`${apparel.label} selected`, {
      description: "Click 'Try It On' to see realistic preview",
    });
  };

  const handleRemoveApparel = (category: string) => {
    setAppliedApparels((prev) => {
      const updated = { ...prev };
      delete updated[category];
      return updated;
    });
    toast.info("Item removed");
  };

  const handleClearAll = () => {
    setSelectedBodyId(null);
    setAppliedApparels({});
    toast.info("All selections cleared");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Virtual Styling Studio</h1>
              <p className="text-sm text-muted-foreground">
                AI-Powered Virtual Try-On
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column: Preview */}
          <div className="lg:sticky lg:top-24 h-fit">
            <PreviewCanvas
              selectedBodyId={selectedBodyId}
              appliedApparels={appliedApparels}
              onRemoveApparel={handleRemoveApparel}
              onClearAll={handleClearAll}
            />
          </div>

          {/* Right Column: Selectors */}
          <div className="space-y-8">
            <BodySelector
              selectedBodyId={selectedBodyId}
              onBodySelect={handleBodySelect}
            />

            <div className="border-t pt-8">
              <ApparelCatalog
                selectedBodyId={selectedBodyId}
                appliedApparels={appliedApparels}
                onApparelSelect={handleApparelSelect}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>Virtual Fashion Styling Studio - AI-Powered Realistic Try-On</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
