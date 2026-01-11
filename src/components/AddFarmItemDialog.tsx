import { useState, useMemo } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sprout, Bird, Loader2 } from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";

// Available crops for selection
const AVAILABLE_CROPS = [
    { id: "maize", name: "Maize" },
    { id: "tobacco", name: "Tobacco" },
    { id: "cotton", name: "Cotton" },
    { id: "wheat", name: "Wheat" },
    { id: "sorghum", name: "Sorghum" },
    { id: "groundnuts", name: "Groundnuts" },
    { id: "soybeans", name: "Soybeans" },
    { id: "sunflower", name: "Sunflower" },
    { id: "vegetables", name: "Vegetables" },
    { id: "fruits", name: "Fruits" },
];

// Available livestock for selection
const AVAILABLE_LIVESTOCK = [
    { id: "cattle", name: "Cattle" },
    { id: "goats", name: "Goats" },
    { id: "sheep", name: "Sheep" },
    { id: "pigs", name: "Pigs" },
    { id: "chickens", name: "Chickens" },
    { id: "ducks", name: "Ducks" },
    { id: "turkeys", name: "Turkeys" },
    { id: "rabbits", name: "Rabbits" },
    { id: "donkeys", name: "Donkeys" },
    { id: "horses", name: "Horses" },
];

interface AddFarmItemDialogProps {
    isOpen: boolean;
    onClose: () => void;
    type: "crop" | "livestock";
}

const AddFarmItemDialog = ({ isOpen, onClose, type }: AddFarmItemDialogProps) => {
    const { farmer, updateProfile, isSaving } = useFarmer();
    const [selectedItems, setSelectedItems] = useState<string[]>([]);

    // Get current items and available items based on type
    const currentItems = useMemo(() => {
        if (type === "crop") {
            return farmer?.crops || [];
        }
        return farmer?.livestock?.map(l => l.toLowerCase()) || [];
    }, [farmer, type]);

    const availableItems = type === "crop" ? AVAILABLE_CROPS : AVAILABLE_LIVESTOCK;

    // Filter to only show items not already added
    const itemsToShow = useMemo(() => {
        return availableItems.filter(item => !currentItems.includes(item.id));
    }, [availableItems, currentItems]);

    const handleToggle = (itemId: string) => {
        setSelectedItems(prev =>
            prev.includes(itemId)
                ? prev.filter(id => id !== itemId)
                : [...prev, itemId]
        );
    };

    const handleSave = async () => {
        if (!farmer || selectedItems.length === 0) return;

        try {
            if (type === "crop") {
                await updateProfile({
                    ...farmer,
                    crops: [...(farmer.crops || []), ...selectedItems],
                });
            } else {
                await updateProfile({
                    ...farmer,
                    livestock: [...(farmer.livestock || []), ...selectedItems],
                });
            }
            setSelectedItems([]);
            onClose();
        } catch (error) {
            console.error("Failed to update profile:", error);
        }
    };

    const handleClose = () => {
        setSelectedItems([]);
        onClose();
    };

    const isCrop = type === "crop";
    const Icon = isCrop ? Sprout : Bird;
    const title = isCrop ? "Add Crops" : "Add Livestock";
    const noItemsMessage = isCrop
        ? "You've already added all available crops!"
        : "You've already added all available livestock!";

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-primary" />
                        {title}
                    </DialogTitle>
                </DialogHeader>

                {itemsToShow.length === 0 ? (
                    <div className="py-8 text-center text-muted-foreground">
                        <Icon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>{noItemsMessage}</p>
                    </div>
                ) : (
                    <>
                        <p className="text-sm text-muted-foreground mb-4">
                            Select the {type === "crop" ? "crops" : "livestock"} you want to add to your farm:
                        </p>
                        <ScrollArea className="max-h-[300px] pr-4">
                            <div className="space-y-3">
                                {itemsToShow.map((item) => (
                                    <label
                                        key={item.id}
                                        className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors"
                                    >
                                        <Checkbox
                                            checked={selectedItems.includes(item.id)}
                                            onCheckedChange={() => handleToggle(item.id)}
                                        />
                                        <div className="flex items-center gap-2 flex-1">
                                            <Icon className="w-4 h-4 text-primary" />
                                            <span className="font-medium text-foreground">
                                                {item.name}
                                            </span>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </ScrollArea>
                    </>
                )}

                <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={handleClose}>
                        Cancel
                    </Button>
                    {itemsToShow.length > 0 && (
                        <Button
                            onClick={handleSave}
                            disabled={selectedItems.length === 0 || isSaving}
                        >
                            {isSaving ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                `Add ${selectedItems.length || ""} ${type === "crop" ? "Crop" : "Livestock"}${selectedItems.length !== 1 ? "s" : ""}`
                            )}
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AddFarmItemDialog;
