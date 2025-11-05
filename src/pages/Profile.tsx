import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, BookOpen, Heart, Calendar, Mail, Loader2, LogOut } from "lucide-react";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface UserStats {
  prayerCount: number;
  activePlansCount: number;
  memberSince: string;
}

const Profile = () => {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<UserStats>({
    prayerCount: 0,
    activePlansCount: 0,
    memberSince: "",
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchUserStats();
  }, [user]);

  const fetchUserStats = async () => {
    if (!user) return;

    try {
      const [prayersResult, plansResult] = await Promise.all([
        supabase
          .from("prayer_journal")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id),
        supabase
          .from("reading_progress")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id),
      ]);

      setStats({
        prayerCount: prayersResult.count || 0,
        activePlansCount: plansResult.count || 0,
        memberSince: new Date(user.created_at).toLocaleDateString(),
      });
    } catch (error: any) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: "Signed out",
        description: "You have been signed out successfully.",
      });
      navigate("/login");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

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
          <div className="w-20 h-20 rounded-full gradient-divine mx-auto mb-4 flex items-center justify-center shadow-glow">
            <User className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Profile
          </h1>
          <p className="text-muted-foreground">
            Your spiritual journey with BibleBeacon
          </p>
        </div>

        <Card className="p-6 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="font-medium">{stats.memberSince}</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Prayer Journal</h3>
                  <p className="text-sm text-muted-foreground">Total prayers</p>
                </div>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-1">
                {stats.prayerCount}
              </Badge>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/prayer-journal")}
            >
              View Journal
            </Button>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Reading Plans</h3>
                  <p className="text-sm text-muted-foreground">Active plans</p>
                </div>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-1">
                {stats.activePlansCount}
              </Badge>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/reading-plans")}
            >
              View Plans
            </Button>
          </Card>
        </div>

        <Card className="p-6 mb-12">
          <h3 className="text-xl font-semibold mb-4">Account Actions</h3>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => navigate("/settings")}
            >
              <User className="mr-2 h-4 w-4" />
              Settings
            </Button>
            <Button
              variant="destructive"
              className="w-full justify-start"
              onClick={handleSignOut}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </Card>

        <Footer />
      </div>
    </div>
  );
};

export default Profile;
