import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Heart, Plus, Check, X, Loader2, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface Prayer {
  id: string;
  title: string;
  content: string | null;
  answered: boolean;
  created_at: string;
}

const PrayerJournal = () => {
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchPrayers();

    const channel = supabase
      .channel("prayer_journal_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "prayer_journal",
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchPrayers();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const fetchPrayers = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("prayer_journal")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPrayers(data || []);
    } catch (error: any) {
      toast({
        title: "Error loading prayers",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addPrayer = async () => {
    if (!newTitle.trim() || !user) return;

    try {
      const { error } = await supabase.from("prayer_journal").insert({
        user_id: user.id,
        title: newTitle.trim(),
        content: newContent.trim() || null,
        answered: false,
      });

      if (error) throw error;

      toast({
        title: "Prayer added",
        description: "Your prayer has been added to your journal.",
      });

      setNewTitle("");
      setNewContent("");
      setIsAdding(false);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const toggleAnswered = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from("prayer_journal")
        .update({ answered: !currentStatus })
        .eq("id", id);

      if (error) throw error;

      toast({
        title: currentStatus ? "Prayer reopened" : "Prayer answered!",
        description: currentStatus
          ? "Prayer marked as in progress"
          : "Praise God for answered prayers!",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const totalPrayers = prayers.length;
  const answeredPrayers = prayers.filter((p) => p.answered).length;
  const inProgressPrayers = totalPrayers - answeredPrayers;

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-20 md:pb-8 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full gradient-divine mx-auto mb-4 flex items-center justify-center shadow-glow">
            <Heart className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Prayer Journal
          </h1>
          <p className="text-muted-foreground italic mb-6 verse-text">
            "The prayer of a righteous person is powerful and effective." - James 5:16
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="p-4 text-center">
            <div className="text-3xl font-bold text-primary mb-1">{totalPrayers}</div>
            <div className="text-sm text-muted-foreground">Total Prayers</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">{answeredPrayers}</div>
            <div className="text-sm text-muted-foreground">Answered</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-1">{inProgressPrayers}</div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </Card>
        </div>

        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="w-full mb-6 shadow-glow"
          size="lg"
        >
          <Plus className="mr-2 h-5 w-5" />
          Add New Prayer Request
        </Button>

        {isAdding && (
          <Card className="p-6 mb-6 shadow-soft">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Prayer Title</label>
                <Input
                  placeholder="What would you like to pray about?"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Prayer Details (Optional)
                </label>
                <Textarea
                  placeholder="Share more details about your prayer request..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={addPrayer} className="flex-1">
                  <Check className="mr-2 h-4 w-4" />
                  Save Prayer
                </Button>
                <Button
                  onClick={() => {
                    setIsAdding(false);
                    setNewTitle("");
                    setNewContent("");
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        )}

        <div className="space-y-4 mb-12">
          {prayers.length === 0 ? (
            <Card className="p-12 text-center">
              <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No prayers yet</h3>
              <p className="text-muted-foreground mb-4">
                Start your prayer journal by adding your first prayer request
              </p>
            </Card>
          ) : (
            prayers.map((prayer) => (
              <Card
                key={prayer.id}
                className={`p-6 shadow-soft hover:shadow-glow transition-all duration-300 ${
                  prayer.answered ? "bg-green-50/50 dark:bg-green-950/20" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold flex-1">{prayer.title}</h3>
                  <Badge
                    variant={prayer.answered ? "default" : "secondary"}
                    className="ml-4"
                  >
                    {prayer.answered ? "Answered" : "In Progress"}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(prayer.created_at).toLocaleDateString()}</span>
                </div>

                {prayer.content && (
                  <p className="text-sm text-muted-foreground mb-4 whitespace-pre-wrap">
                    {prayer.content}
                  </p>
                )}

                <Button
                  onClick={() => toggleAnswered(prayer.id, prayer.answered)}
                  variant={prayer.answered ? "outline" : "default"}
                  size="sm"
                >
                  {prayer.answered ? (
                    <>
                      <X className="mr-2 h-4 w-4" />
                      Mark as In Progress
                    </>
                  ) : (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Mark as Answered
                    </>
                  )}
                </Button>
              </Card>
            ))
          )}
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default PrayerJournal;
