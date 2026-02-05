import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Upload, X, Check } from "lucide-react";
import aiScanningIcon from "@/assets/ai-scanning.png";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import FoodLoader from "@/components/FoodLoader";
interface DetectedIngredient {
  name: string;
  confidence: number;
  category: string;
  confirmed?: boolean;
}
interface IngredientScannerProps {
  onIngredientsDetected: (ingredients: string[]) => void;
}
export const IngredientScanner = ({
  onIngredientsDetected
}: IngredientScannerProps) => {
  const [isScanning, setIsScanning] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [detectedIngredients, setDetectedIngredients] = useState<DetectedIngredient[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment"
        }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      toast.error("Could not access camera. Please upload an image instead.");
    }
  };
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };
  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const imageData = canvas.toDataURL("image/jpeg", 0.8);
        setCapturedImage(imageData);
        stopCamera();
        scanImage(imageData);
      }
    }
  };
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result as string;
        setCapturedImage(imageData);
        scanImage(imageData);
      };
      reader.readAsDataURL(file);
    }
  };
  const scanImage = async (imageData: string) => {
    setIsScanning(true);
    setDetectedIngredients([]);
    try {
      const {
        data,
        error
      } = await supabase.functions.invoke("scan-ingredients", {
        body: {
          image: imageData
        }
      });
      if (error) throw error;
      if (data.error) {
        toast.error(data.error);
        return;
      }
      const ingredients = data.ingredients || [];
      setDetectedIngredients(ingredients.map((ing: DetectedIngredient) => ({
        ...ing,
        confirmed: true
      })));
      if (ingredients.length === 0) {
        toast.info("No ingredients detected. Try a clearer photo.");
      } else {
        toast.success(`Found ${ingredients.length} ingredient${ingredients.length !== 1 ? 's' : ''}!`);
      }
    } catch (error) {
      console.error("Error scanning image:", error);
      toast.error("Failed to scan image. Please try again.");
    } finally {
      setIsScanning(false);
    }
  };
  const toggleIngredient = (index: number) => {
    setDetectedIngredients(prev => prev.map((ing, i) => i === index ? {
      ...ing,
      confirmed: !ing.confirmed
    } : ing));
  };
  const confirmAndAdd = () => {
    const confirmedIngredients = detectedIngredients.filter(ing => ing.confirmed).map(ing => ing.name);
    if (confirmedIngredients.length === 0) {
      toast.error("Please select at least one ingredient");
      return;
    }
    onIngredientsDetected(confirmedIngredients);
    toast.success(`Added ${confirmedIngredients.length} ingredient${confirmedIngredients.length !== 1 ? 's' : ''}!`);

    // Reset
    setCapturedImage(null);
    setDetectedIngredients([]);
  };
  const reset = () => {
    setCapturedImage(null);
    setDetectedIngredients([]);
    stopCamera();
  };
  return <Card className="border-2 border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-2">
          <img alt="AI Scanner" className="w-6 h-6" src="/lovable-uploads/e984aab1-653e-4763-8380-1a9016f88511.png" />
          <CardTitle>AI Ingredient Scanner</CardTitle>
        </div>
        <CardDescription className="text-base">
          Take a photo or upload an image of your ingredients, and we'll identify them for you!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!capturedImage && !isCameraActive && <div className="gap-2 flex flex-col md:flex-row">
            <Button onClick={startCamera} className="flex-1">
              <Camera className="w-4 h-4 mr-2" />
              Open Camera
            </Button>
            <Button variant="secondary" onClick={() => fileInputRef.current?.click()} className="flex-1">
              <Upload className="w-4 h-4 mr-2" />
              Upload Photo
            </Button>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </div>}

        {isCameraActive && <div className="space-y-3">
            <video ref={videoRef} autoPlay playsInline className="w-full rounded-lg bg-black" />
            <div className="flex gap-2">
              <Button onClick={capturePhoto} className="flex-1">
                <Camera className="w-4 h-4 mr-2" />
                Capture
              </Button>
              <Button variant="outline" onClick={stopCamera}>
                Cancel
              </Button>
            </div>
          </div>}

        {capturedImage && <div className="space-y-4">
            <div className="relative h-max-[400] flex justify-center">
              <img src={capturedImage} alt="Captured" className="relative max-h-[400px]" />
              {!isScanning && detectedIngredients.length === 0 && <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={reset}>
                  <X className="w-4 h-4" />
                </Button>}
            </div>

            {isScanning && <div className="py-8">
                <FoodLoader text="Analyzing ingredients..." />
              </div>}

            {!isScanning && detectedIngredients.length > 0 && <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">We found these in your kitchen:</h4>
                  <Button size="sm" variant="outline" onClick={reset}>
                    <X className="w-3 h-3 mr-1" />
                    Clear
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {detectedIngredients.map((ingredient, index) => <Badge key={index} variant={ingredient.confirmed ? "default" : "outline"} className="text-sm py-2 px-3 pr-1 group">
                      <span className="flex items-center gap-2">
                        <span className="capitalize">{ingredient.name}</span>
                        <span className="text-xs opacity-70">
                          {Math.round(ingredient.confidence * 100)}%
                        </span>
                        <button onClick={e => {
                  e.stopPropagation();
                  toggleIngredient(index);
                }} className="ml-1 hover:bg-background/20 rounded-full p-1 transition-colors">
                          {ingredient.confirmed ? <X className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                        </button>
                      </span>
                    </Badge>)}
                </div>

                <Button onClick={confirmAndAdd} className="w-full" disabled={!detectedIngredients.some(ing => ing.confirmed)}>
                  <Check className="w-4 h-4 mr-2" />
                  Add Selected Ingredients ({detectedIngredients.filter(ing => ing.confirmed).length})
                </Button>
              </div>}
          </div>}
      </CardContent>
    </Card>;
};