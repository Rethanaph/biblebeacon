import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX, User, UserRound } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSettings } from "@/contexts/SettingsContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface VoiceReaderProps {
  text: string;
}

const VoiceReader = ({ text }: VoiceReaderProps) => {
  const [isReading, setIsReading] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>("");
  const { toast } = useToast();
  const { getCurrentLanguage } = useSettings();

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      
      const currentLang = getCurrentLanguage();
      const targetLang = currentLang?.voiceLang || 'en-US';
      
      // Try to find a voice matching the selected Bible language
      let matchingVoice = availableVoices.find(v => v.lang === targetLang);
      
      // If exact match not found, try language prefix match (e.g., 'en' for 'en-US')
      if (!matchingVoice) {
        const langPrefix = targetLang.split('-')[0];
        matchingVoice = availableVoices.find(v => v.lang.startsWith(langPrefix));
      }
      
      // Fallback to English if no match
      if (!matchingVoice) {
        matchingVoice = availableVoices.find(v => v.lang.startsWith('en'));
      }
      
      if (matchingVoice && !selectedVoice) {
        setSelectedVoice(matchingVoice.name);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [getCurrentLanguage]);

  const maleVoices = voices.filter(v => 
    v.name.toLowerCase().includes('male') || 
    v.name.toLowerCase().includes('man') ||
    v.name.toLowerCase().includes('david') ||
    v.name.toLowerCase().includes('james')
  );

  const femaleVoices = voices.filter(v => 
    v.name.toLowerCase().includes('female') || 
    v.name.toLowerCase().includes('woman') ||
    v.name.toLowerCase().includes('samantha') ||
    v.name.toLowerCase().includes('victoria') ||
    v.name.toLowerCase().includes('karen')
  );

  const toggleReading = () => {
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(text);
      
      const voice = voices.find(v => v.name === selectedVoice);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.rate = 0.9;
      utterance.pitch = 1;
      
      utterance.onend = () => {
        setIsReading(false);
      };

      utterance.onerror = () => {
        setIsReading(false);
        toast({
          title: "Error",
          description: "Failed to read text",
          variant: "destructive",
        });
      };

      window.speechSynthesis.speak(utterance);
      setIsReading(true);
    }
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <Select value={selectedVoice} onValueChange={setSelectedVoice}>
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Select voice" />
        </SelectTrigger>
        <SelectContent>
          {femaleVoices.length > 0 && (
            <>
              <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground flex items-center gap-2">
                <User className="h-4 w-4" />
                Female Voices
              </div>
              {femaleVoices.map((voice) => (
                <SelectItem key={voice.name} value={voice.name}>
                  {voice.name.split(' ')[0]} ({voice.lang})
                </SelectItem>
              ))}
            </>
          )}
          {maleVoices.length > 0 && (
            <>
              <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground flex items-center gap-2">
                <UserRound className="h-4 w-4" />
                Male Voices
              </div>
              {maleVoices.map((voice) => (
                <SelectItem key={voice.name} value={voice.name}>
                  {voice.name.split(' ')[0]} ({voice.lang})
                </SelectItem>
              ))}
            </>
          )}
          {voices.filter(v => !maleVoices.includes(v) && !femaleVoices.includes(v)).length > 0 && (
            <>
              <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground">
                Other Voices
              </div>
              {voices
                .filter(v => !maleVoices.includes(v) && !femaleVoices.includes(v))
                .map((voice) => (
                  <SelectItem key={voice.name} value={voice.name}>
                    {voice.name.split(' ')[0]} ({voice.lang})
                  </SelectItem>
                ))}
            </>
          )}
        </SelectContent>
      </Select>

      <Button
        onClick={toggleReading}
        variant={isReading ? "destructive" : "default"}
        size="sm"
      >
        {isReading ? (
          <>
            <VolumeX className="h-4 w-4 mr-2" />
            Stop Reading
          </>
        ) : (
          <>
            <Volume2 className="h-4 w-4 mr-2" />
            Read Aloud
          </>
        )}
      </Button>
    </div>
  );
};

export default VoiceReader;
