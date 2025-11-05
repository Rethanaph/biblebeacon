import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search as SearchIcon, Book } from "lucide-react";
import Footer from "@/components/Footer";
import { searchBible } from "@/data/bibleData";

interface SearchResult {
  reference: string;
  text: string;
  book: string;
  chapter: number;
  verse: number;
}

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  const handleSearch = () => {
    if (query.trim()) {
      const searchResults = searchBible(query);
      const formattedResults = searchResults.map(verse => ({
        reference: `${verse.book} ${verse.chapter}:${verse.verse}`,
        text: verse.text,
        book: verse.book,
        chapter: verse.chapter,
        verse: verse.verse,
      }));
      setResults(formattedResults);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', serif" }}>
            Search the Bible
          </h1>
          <p className="text-muted-foreground text-lg">
            Search by keywords, topics, or scripture references
          </p>
        </div>

        {/* Search Bar */}
        <Card className="p-6 mb-8 shadow-soft">
          <div className="flex gap-3">
            <Input
              placeholder="e.g., love, faith, John 3:16..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="text-lg"
            />
            <Button 
              onClick={handleSearch}
              className="gradient-divine shadow-glow hover:scale-105 transition-all duration-300"
              size="lg"
            >
              <SearchIcon className="h-5 w-5" />
            </Button>
          </div>
        </Card>

        {/* Search Results */}
        {results.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold mb-4">
              Search Results ({results.length})
            </h2>
            {results.map((result, index) => (
              <Card key={index} className="p-6 hover:shadow-glow transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Book className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-accent mb-2">
                      {result.reference}
                    </h3>
                    <p className="verse-text">
                      "{result.text}"
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {results.length === 0 && query && (
          <Card className="p-12 text-center">
            <SearchIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No results found</h3>
            <p className="text-muted-foreground">
              Try searching for different keywords or scripture references
            </p>
          </Card>
        )}

        {!query && (
          <Card className="p-12 text-center">
            <SearchIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Start Your Search</h3>
            <p className="text-muted-foreground">
              Enter keywords, topics, or scripture references to find verses
            </p>
          </Card>
        )}

        <Footer />
      </div>
    </div>
  );
};

export default Search;
