import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Highlighter, StickyNote } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import Footer from "@/components/Footer";
import LanguageSelector from "@/components/LanguageSelector";
import FontSelector from "@/components/FontSelector";
import VoiceReader from "@/components/VoiceReader";
import { useSettings, fonts } from "@/contexts/SettingsContext";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

interface Verse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

interface VerseHighlight {
  color: string;
  note?: string;
}

interface Highlights {
  [key: string]: VerseHighlight;
}

const highlightColors = [
  { name: "Yellow", value: "bg-yellow-200/50 dark:bg-yellow-500/30" },
  { name: "Green", value: "bg-green-200/50 dark:bg-green-500/30" },
  { name: "Blue", value: "bg-blue-200/50 dark:bg-blue-500/30" },
  { name: "Pink", value: "bg-pink-200/50 dark:bg-pink-500/30" },
  { name: "Purple", value: "bg-purple-200/50 dark:bg-purple-500/30" },
];

const BibleBook = () => {
  const { bookName, chapter } = useParams();
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [highlights, setHighlights] = useState<Highlights>({});
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState("");
  const { language, font } = useSettings();

  useEffect(() => {
    if (bookName && chapter) {
      fetchChapter(bookName, chapter);
      loadHighlights();
    }
  }, [bookName, chapter, language]);

  const getStorageKey = () => `bible-highlights-${bookName}-${chapter}`;

  const loadHighlights = () => {
    const saved = localStorage.getItem(getStorageKey());
    if (saved) {
      setHighlights(JSON.parse(saved));
    }
  };

  const saveHighlights = (newHighlights: Highlights) => {
    localStorage.setItem(getStorageKey(), JSON.stringify(newHighlights));
    setHighlights(newHighlights);
  };

  const highlightVerse = (verseNum: number, color: string) => {
    const newHighlights = {
      ...highlights,
      [verseNum]: { color, note: highlights[verseNum]?.note },
    };
    saveHighlights(newHighlights);
  };

  const removeHighlight = (verseNum: number) => {
    const newHighlights = { ...highlights };
    delete newHighlights[verseNum];
    saveHighlights(newHighlights);
  };

  const openNoteDialog = (verseNum: number) => {
    setSelectedVerse(verseNum);
    setCurrentNote(highlights[verseNum]?.note || "");
    setNoteDialogOpen(true);
  };

  const saveNote = () => {
    if (selectedVerse !== null) {
      const newHighlights = {
        ...highlights,
        [selectedVerse]: {
          color: highlights[selectedVerse]?.color || highlightColors[0].value,
          note: currentNote,
        },
      };
      saveHighlights(newHighlights);
    }
    setNoteDialogOpen(false);
    setCurrentNote("");
    setSelectedVerse(null);
  };

  const fetchChapter = async (book: string, chap: string) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://bible-api.com/${book}+${chap}?translation=web`
      );
      
      if (!response.ok) throw new Error("Failed to fetch chapter");
      
      const data = await response.json();
      
      if (!data.verses || data.verses.length === 0) {
        throw new Error("No verses found");
      }
      
      setVerses(data.verses);
    } catch (err) {
      setError("Failed to load scripture. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fontClass = fonts.find(f => f.value === font)?.class || "font-sans";
  const fullText = verses.map(v => v.text).join(" ");

  return (
    <div className="min-h-screen pt-24 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/bible">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Bible Library
          </Button>
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', serif" }}>
            {bookName} {chapter}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
            <LanguageSelector />
            <FontSelector />
            {verses.length > 0 && <VoiceReader text={fullText} />}
          </div>
        </div>

        {loading && (
          <Card className="p-8">
            <div className="space-y-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="h-6 w-12" />
                  <Skeleton className="h-6 flex-1" />
                </div>
              ))}
            </div>
          </Card>
        )}

        {error && (
          <Card className="p-8 text-center">
            <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Unable to Load Scripture</h3>
            <p className="text-muted-foreground">{error}</p>
          </Card>
        )}

        {!loading && !error && verses.length > 0 && (
          <Card className={`p-8 shadow-soft ${fontClass}`}>
            <div className="space-y-6">
              {verses.map((verse) => (
                <ContextMenu key={verse.verse}>
                  <ContextMenuTrigger>
                    <div
                      className={`flex gap-4 p-2 rounded transition-colors cursor-pointer ${
                        highlights[verse.verse]
                          ? highlights[verse.verse].color
                          : "hover:bg-accent/5"
                      }`}
                    >
                      <span className="text-primary font-bold text-lg flex-shrink-0 w-12">
                        {verse.verse}
                      </span>
                      <div className="flex-1">
                        <p className="verse-text leading-relaxed">
                          {verse.text.trim()}
                        </p>
                        {highlights[verse.verse]?.note && (
                          <div className="mt-2 p-2 bg-muted/50 rounded text-sm italic flex items-start gap-2">
                            <StickyNote className="h-4 w-4 mt-0.5 flex-shrink-0" />
                            <span>{highlights[verse.verse].note}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </ContextMenuTrigger>
                  <ContextMenuContent className="w-64">
                    <div className="px-2 py-1.5 text-sm font-semibold">
                      <Highlighter className="h-4 w-4 inline mr-2" />
                      Highlight
                    </div>
                    {highlightColors.map((color) => (
                      <ContextMenuItem
                        key={color.name}
                        onClick={() => highlightVerse(verse.verse, color.value)}
                      >
                        <div className="flex items-center gap-2 w-full">
                          <div className={`w-6 h-6 rounded ${color.value} border`} />
                          <span>{color.name}</span>
                        </div>
                      </ContextMenuItem>
                    ))}
                    <ContextMenuItem onClick={() => openNoteDialog(verse.verse)}>
                      <StickyNote className="h-4 w-4 mr-2" />
                      {highlights[verse.verse]?.note ? "Edit Note" : "Add Note"}
                    </ContextMenuItem>
                    {highlights[verse.verse] && (
                      <ContextMenuItem
                        onClick={() => removeHighlight(verse.verse)}
                        className="text-destructive"
                      >
                        Remove Highlight
                      </ContextMenuItem>
                    )}
                  </ContextMenuContent>
                </ContextMenu>
              ))}
            </div>
          </Card>
        )}

        <Dialog open={noteDialogOpen} onOpenChange={setNoteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Add Note for Verse {selectedVerse}
              </DialogTitle>
            </DialogHeader>
            <Textarea
              placeholder="Enter your notes, thoughts, or reflections..."
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              className="min-h-[150px]"
            />
            <DialogFooter>
              <Button variant="outline" onClick={() => setNoteDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={saveNote}>Save Note</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Footer />
      </div>
    </div>
  );
};

export default BibleBook;
