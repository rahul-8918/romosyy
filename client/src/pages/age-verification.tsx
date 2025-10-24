import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { setAgeVerified } from "@/lib/storage-utils";

export default function AgeVerification() {
  const [, setLocation] = useLocation();
  const [showWarning, setShowWarning] = useState(false);

  const handleAccept = () => {
    setAgeVerified(true);
    setLocation("/setup");
  };

  const handleDecline = () => {
    setShowWarning(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#7B61FF] via-[#00C4FF] to-[#121212]">
      <Card className="max-w-md w-full p-8 text-center space-y-6 bg-card/95 backdrop-blur">
        <div className="text-6xl mb-4">🌀</div>
        <h1 className="text-4xl font-bold font-poppins bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] bg-clip-text text-transparent">
          Roomsyy
        </h1>
        <p className="text-xl font-medium text-muted-foreground">
          Join. Chat. Share. Stay chill, stay safe.
        </p>
        
        <div className="space-y-4 pt-4">
          <p className="text-sm text-foreground/90">
            This is an <span className="font-bold text-primary">18+ platform</span>. By continuing, you confirm that you are at least 18 years old.
          </p>
          
          {!showWarning ? (
            <div className="flex flex-col gap-3">
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] hover:opacity-90"
                onClick={handleAccept}
                data-testid="button-accept-age"
              >
                I am 18 or older
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full"
                onClick={handleDecline}
                data-testid="button-decline-age"
              >
                I am under 18
              </Button>
            </div>
          ) : (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="text-sm text-destructive font-medium">
                Sorry, you must be 18 or older to use Roomsyy.
              </p>
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground pt-4">
          By using Roomsyy, you agree to our Community Guidelines. No nudity, hate speech, or harassment allowed.
        </p>
      </Card>
    </div>
  );
}
