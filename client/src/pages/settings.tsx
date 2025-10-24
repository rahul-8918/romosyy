import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Shield, Ban, AlertTriangle, Trash2, LogOut } from "lucide-react";
import { clearUserData } from "@/lib/storage-utils";

export default function Settings() {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    clearUserData();
    localStorage.removeItem("roomsyy_temp_nickname");
    localStorage.removeItem("roomsyy_temp_avatar");
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/profile")}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold font-poppins">Settings</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Privacy Settings */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Privacy</h3>
          </div>
          
          <div className="flex items-center justify-between py-3 border-b border-border">
            <div className="space-y-0.5">
              <Label htmlFor="blur-media">Blur Media from Unknown Users</Label>
              <p className="text-xs text-muted-foreground">
                Tap to reveal images and videos
              </p>
            </div>
            <Switch id="blur-media" data-testid="switch-blur-media" />
          </div>

          <div className="flex items-center justify-between py-3">
            <div className="space-y-0.5">
              <Label htmlFor="read-receipts">Read Receipts</Label>
              <p className="text-xs text-muted-foreground">
                Show when you've read messages
              </p>
            </div>
            <Switch id="read-receipts" defaultChecked data-testid="switch-read-receipts" />
          </div>
        </Card>

        {/* Safety Settings */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Safety</h3>
          </div>
          
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => setLocation("/blocked-users")}
            data-testid="button-blocked-users"
          >
            <Ban className="h-4 w-4 mr-2" />
            Blocked Users
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => setLocation("/report-center")}
            data-testid="button-report-center"
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Report Center
          </Button>
        </Card>

        {/* Community Guidelines */}
        <Card className="p-6">
          <h3 className="font-semibold mb-2">Community Guidelines</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Roomsyy is a safe space for 18+ users. Please follow these rules:
          </p>
          <ul className="text-sm space-y-2 text-muted-foreground">
            <li>• No nudity, sexual content, or explicit material</li>
            <li>• No hate speech, harassment, or bullying</li>
            <li>• No spam or malicious content</li>
            <li>• Respect others' privacy and anonymity</li>
            <li>• 3 strikes = permanent ban</li>
          </ul>
        </Card>

        {/* Danger Zone */}
        <Card className="p-6 space-y-4 border-destructive/20">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h3 className="font-semibold text-destructive">Danger Zone</h3>
          </div>
          
          <Button
            variant="outline"
            className="w-full justify-start text-destructive border-destructive/20 hover:bg-destructive/10"
            data-testid="button-delete-account"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Account
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </Card>
      </main>
    </div>
  );
}
