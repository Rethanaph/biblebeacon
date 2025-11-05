import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Settings as SettingsIcon } from "lucide-react";
import Footer from "@/components/Footer";
import { ThemeSelector } from "@/components/ThemeSelector";
import LanguageDownload from "@/components/LanguageDownload";
import FontSelector from "@/components/FontSelector";
import LanguageSelector from "@/components/LanguageSelector";

const Settings = () => {
  return (
    <div className="min-h-screen pt-24 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full gradient-divine mx-auto mb-4 flex items-center justify-center shadow-glow">
            <SettingsIcon className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', serif" }}>
            Settings
          </h1>
          <p className="text-muted-foreground">
            Customize your BibleBeacon experience
          </p>
        </div>

        <div className="space-y-6">
          {/* Appearance Section */}
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Appearance</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Theme</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Choose your preferred theme (Light, Dark, Pure Black, or Sepia)
                </p>
                <ThemeSelector />
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-3">Reading Font</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Choose your preferred font for Bible reading
                </p>
                <FontSelector />
              </div>
            </div>
          </Card>

          {/* Bible Translation Section */}
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Bible Translation</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Current Translation</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Select your preferred Bible translation
                </p>
                <LanguageSelector />
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-3">Offline Access</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Download Bible translations for offline reading
                </p>
                <LanguageDownload />
              </div>
            </div>
          </Card>

          {/* About Section */}
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">About</h2>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Version:</span> 1.0.0
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Created by:</span> Rute Naftal Mucavele
              </p>
              <p className="text-sm text-muted-foreground">
                BibleBeacon - Your spiritual companion for daily Bible reading, prayer, and reflection.
              </p>
            </div>
          </Card>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Settings;
