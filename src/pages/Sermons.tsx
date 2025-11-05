import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, User, PlayCircle } from "lucide-react";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Sermon {
  id: string;
  title: string;
  pastor: string;
  description: string | null;
  video_url: string;
  thumbnail_url: string | null;
  duration_minutes: number | null;
  category: string | null;
}

const Sermons = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchSermons();
  }, []);

  const fetchSermons = async () => {
    try {
      const { data, error } = await supabase
        .from("sermons")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setSermons(data || []);
    } catch (error: any) {
      toast({
        title: "Error loading sermons",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Group sermons by pastor
  const groupedSermons = sermons.reduce((acc, sermon) => {
    if (!acc[sermon.pastor]) {
      acc[sermon.pastor] = [];
    }
    acc[sermon.pastor].push(sermon);
    return acc;
  }, {} as Record<string, Sermon[]>);

  const playAllVideos = (videos: Sermon[]) => {
    // Open first video, then create playlist links
    if (videos.length > 0) {
      window.open(videos[0].video_url, "_blank");
      // You could also create a custom playlist player here
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full gradient-divine mx-auto mb-4 flex items-center justify-center shadow-glow">
            <Play className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Sermons
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Watch powerful messages from anointed men and women of God
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading sermons...</p>
          </div>
        ) : (
          <div className="space-y-12 mb-12">
            {Object.entries(groupedSermons).map(([pastor, videos]) => (
              <div key={pastor} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{pastor}</h2>
                      <p className="text-sm text-muted-foreground">
                        {videos.length} sermon{videos.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => playAllVideos(videos)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-glow transition-all duration-300"
                  >
                    <PlayCircle className="h-5 w-5" />
                    <span className="hidden sm:inline">Play All</span>
                  </button>
                </div>

                <Carousel
                  opts={{
                    align: "start",
                    loop: false,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {videos.map((sermon) => (
                      <CarouselItem
                        key={sermon.id}
                        className="md:basis-1/2 lg:basis-1/3"
                      >
                        <Card
                          className="overflow-hidden hover:shadow-glow transition-all duration-300 cursor-pointer h-full"
                          onClick={() => window.open(sermon.video_url, "_blank")}
                        >
                          {sermon.thumbnail_url && (
                            <div className="relative aspect-video bg-muted">
                              <img
                                src={sermon.thumbnail_url}
                                alt={sermon.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <Play className="h-12 w-12 text-white" />
                              </div>
                            </div>
                          )}
                          <div className="p-4 space-y-2">
                            <div className="flex items-center justify-between">
                              {sermon.category && (
                                <Badge variant="secondary" className="text-xs">
                                  {sermon.category}
                                </Badge>
                              )}
                              {sermon.duration_minutes && (
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <Clock className="h-3 w-3" />
                                  <span>{sermon.duration_minutes} min</span>
                                </div>
                              )}
                            </div>
                            <h3 className="text-lg font-semibold line-clamp-2">
                              {sermon.title}
                            </h3>
                            {sermon.description && (
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {sermon.description}
                              </p>
                            )}
                          </div>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden md:flex" />
                  <CarouselNext className="hidden md:flex" />
                </Carousel>
              </div>
            ))}
          </div>
        )}

        <Footer />
      </div>
    </div>
  );
};

export default Sermons;
