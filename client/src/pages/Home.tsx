import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Camera, Edit, ClipboardList } from "lucide-react";
import { GreenWaveBackground } from "@/components/GreenWaveBackground";
import { ManualInputModal } from "@/components/ManualInputModal";
import { FullListModal } from "@/components/FullListModal";
import { QRScannerModal } from "@/components/QRScannerModal";
import { GroceryListItem } from "@/components/GroceryListItem";
import { SuggestedItemCard } from "@/components/SuggestedItemCard";
import { type GroceryItem, type GroceryCategory, suggestedItems } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();
  const [manualInputOpen, setManualInputOpen] = useState(false);
  const [fullListOpen, setFullListOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);

  const { data: items = [], isLoading } = useQuery<GroceryItem[]>({
    queryKey: ["/api/grocery-items"],
  });

  const addItemMutation = useMutation({
    mutationFn: async (data: { name: string; category: GroceryCategory; quantity: number }) => {
      return await apiRequest("POST", "/api/grocery-items", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/grocery-items"] });
      toast({
        title: "Item Added",
        description: "Your grocery item has been added to the list.",
      });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/grocery-items/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/grocery-items"] });
    },
  });

  const handleAddItem = (name: string, category: GroceryCategory, quantity: number) => {
    addItemMutation.mutate({ name, category, quantity });
  };

  const handleToggleItem = (id: string) => {
    removeItemMutation.mutate(id);
  };

  const handleQRScan = (data: string) => {
    try {
      const parsed = JSON.parse(data);
      if (parsed.name && parsed.category) {
        handleAddItem(parsed.name, parsed.category, parsed.quantity || 1);
      } else {
        toast({
          title: "Invalid QR Code",
          description: "The QR code does not contain valid grocery item data.",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Invalid QR Code",
        description: "Unable to parse QR code data.",
        variant: "destructive",
      });
    }
  };

  const displayItems = items.slice(0, 6);
  const hasItems = items.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-pink-50 to-background relative overflow-x-hidden pb-24">
      <GreenWaveBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-green-dark">Eco</span>
            <span className="text-primary">sina</span>
          </h1>
        </header>

        {/* Hero Section */}
        <div className="mb-16 flex items-center justify-between gap-8">
          <div className="flex-1">
            <h2 className="text-5xl font-bold text-green-dark mb-4 leading-tight">
              Let's Track Your<br />Groceries
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Track what you need the next time you go out for groceries
            </p>
            <Button
              data-testid="button-see-current-pantry"
              onClick={() => setFullListOpen(true)}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg font-semibold rounded-xl h-auto"
            >
              See Current Pantry
            </Button>
          </div>
          
          <div className="flex-shrink-0">
            <div className="w-48 h-48 bg-gradient-to-br from-pink-200 to-pink-100 rounded-3xl flex items-center justify-center">
              <ClipboardList className="w-24 h-24 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Grocery List Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-3xl font-bold text-green-dark">
              Track and Mark Your List
            </h3>
            <Button
              data-testid="button-see-all"
              onClick={() => setFullListOpen(true)}
              variant="ghost"
              className="text-green-dark hover:text-green-dark/80 font-semibold text-lg"
            >
              See all
            </Button>
          </div>

          <div className="flex gap-6">
            {/* Action Buttons */}
            <div className="flex flex-col gap-4">
              <Button
                data-testid="button-scan"
                onClick={() => setScannerOpen(true)}
                className="bg-primary hover:bg-primary/90 text-white w-24 h-24 rounded-2xl flex flex-col items-center justify-center gap-2 p-4"
              >
                <Camera className="w-8 h-8" />
                <span className="text-sm font-semibold">Scan</span>
              </Button>
              
              <Button
                data-testid="button-self-input"
                onClick={() => setManualInputOpen(true)}
                className="bg-primary hover:bg-primary/90 text-white w-24 h-24 rounded-2xl flex flex-col items-center justify-center gap-2 p-4"
              >
                <Edit className="w-8 h-8" />
                <span className="text-sm font-semibold">Self Input</span>
              </Button>
            </div>

            {/* Grocery List Grid */}
            <div className="flex-1">
              {isLoading ? (
                <div className="bg-white rounded-xl border-2 border-green-dark/30 p-8 text-center">
                  <p className="text-muted-foreground">Loading...</p>
                </div>
              ) : !hasItems ? (
                <div className="bg-white rounded-xl border-2 border-green-dark/30 p-12 text-center">
                  <p data-testid="text-empty-message" className="text-lg text-muted-foreground">
                    Your grocery list is empty. Add items using Scan or Self Input!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {[...Array(6)].map((_, index) => (
                    <div key={index}>
                      {displayItems[index] ? (
                        <GroceryListItem
                          item={displayItems[index]}
                          onToggle={handleToggleItem}
                        />
                      ) : (
                        <div className="bg-transparent rounded-xl border-2 border-dashed border-green-dark/20 p-4 h-full min-h-[72px]" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Suggested Items Section */}
        <div className="relative z-20">
          <h3 className="text-2xl font-bold text-green-dark mb-6">
            Suggested based off items in pantry expiring soon
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {suggestedItems.map((item, index) => (
              <SuggestedItemCard
                key={`${item.name}-${index}`}
                name={item.name}
                category={item.category}
                onAdd={handleAddItem}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      <ManualInputModal
        open={manualInputOpen}
        onOpenChange={setManualInputOpen}
        onAdd={handleAddItem}
      />
      
      <FullListModal
        open={fullListOpen}
        onOpenChange={setFullListOpen}
        items={items}
        onToggleItem={handleToggleItem}
        onAddNew={() => {
          setFullListOpen(false);
          setManualInputOpen(true);
        }}
      />
      
      <QRScannerModal
        open={scannerOpen}
        onOpenChange={setScannerOpen}
        onScan={handleQRScan}
      />
    </div>
  );
}
