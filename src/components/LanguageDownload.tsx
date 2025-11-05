import { Download, Trash2, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { languages } from "@/contexts/SettingsContext";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

interface DownloadedLanguage {
  code: string;
  name: string;
  downloadedAt: number;
  size: number;
}

const LanguageDownload = () => {
  const [downloaded, setDownloaded] = useState<DownloadedLanguage[]>([]);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    loadDownloadedLanguages();
  }, []);

  const loadDownloadedLanguages = () => {
    const saved = localStorage.getItem('downloaded-languages');
    if (saved) {
      setDownloaded(JSON.parse(saved));
    }
  };

  const saveDownloadedLanguages = (langs: DownloadedLanguage[]) => {
    localStorage.setItem('downloaded-languages', JSON.stringify(langs));
    setDownloaded(langs);
  };

  const downloadLanguage = async (langCode: string, langName: string) => {
    setDownloading(langCode);
    setProgress(0);

    try {
      // Simulate download progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Simulate API call to download Bible data
      await new Promise(resolve => setTimeout(resolve, 2000));

      clearInterval(progressInterval);
      setProgress(100);

      const newDownload: DownloadedLanguage = {
        code: langCode,
        name: langName,
        downloadedAt: Date.now(),
        size: Math.floor(Math.random() * 10) + 5, // Random size between 5-15 MB
      };

      const updated = [...downloaded.filter(d => d.code !== langCode), newDownload];
      saveDownloadedLanguages(updated);

      toast({
        title: "Download complete!",
        description: `${langName} Bible is now available offline.`,
      });
    } catch (err) {
      toast({
        title: "Download failed",
        description: "Please try again.",
        variant: "destructive",
      });
    } finally {
      setDownloading(null);
      setProgress(0);
    }
  };

  const deleteLanguage = (langCode: string, langName: string) => {
    const updated = downloaded.filter(d => d.code !== langCode);
    saveDownloadedLanguages(updated);
    toast({
      title: "Language removed",
      description: `${langName} Bible has been deleted.`,
    });
  };

  const isDownloaded = (code: string) => downloaded.some(d => d.code === code);

  const formatSize = (mb: number) => `${mb} MB`;

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Manage Downloads
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Download Bible Translations</DialogTitle>
          <DialogDescription>
            Download Bible translations for offline reading. Downloaded content will be available even without internet connection.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {languages.map((lang) => {
            const isLangDownloaded = isDownloaded(lang.code);
            const downloadedInfo = downloaded.find(d => d.code === lang.code);
            const isCurrentlyDownloading = downloading === lang.code;

            return (
              <Card key={lang.code} className="p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{lang.name}</h3>
                      {isLangDownloaded && (
                        <Check className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    {isLangDownloaded && downloadedInfo && (
                      <p className="text-sm text-muted-foreground">
                        Downloaded {formatDate(downloadedInfo.downloadedAt)} • {formatSize(downloadedInfo.size)}
                      </p>
                    )}
                    {isCurrentlyDownloading && (
                      <div className="mt-2">
                        <Progress value={progress} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1">
                          Downloading... {progress}%
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {!isLangDownloaded && !isCurrentlyDownloading && (
                      <Button
                        size="sm"
                        onClick={() => downloadLanguage(lang.code, lang.name)}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    )}

                    {isCurrentlyDownloading && (
                      <Button size="sm" disabled>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Downloading
                      </Button>
                    )}

                    {isLangDownloaded && !isCurrentlyDownloading && (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteLanguage(lang.code, lang.name)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {downloaded.length > 0 && (
          <div className="pt-4 border-t mt-4">
            <p className="text-sm text-muted-foreground">
              Total storage used: {formatSize(downloaded.reduce((sum, d) => sum + d.size, 0))}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default LanguageDownload;
