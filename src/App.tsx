import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { SettingsProvider } from "./contexts/SettingsContext";
import { AuthProvider } from "./contexts/AuthContext";
import Home from "./pages/Home";
import Bible from "./pages/Bible";
import BibleChapters from "./pages/BibleChapters";
import BibleBook from "./pages/BibleBook";
import ReadingPlans from "./pages/ReadingPlans";
import PrayerJournal from "./pages/PrayerJournal";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Sermons from "./pages/Sermons";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <SettingsProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Navigation />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bible" element={<Bible />} />
              <Route path="/bible/:bookName" element={<BibleChapters />} />
              <Route path="/bible/:bookName/:chapter" element={<BibleBook />} />
              <Route path="/reading-plans" element={<ReadingPlans />} />
              <Route path="/prayer-journal" element={<PrayerJournal />} />
              <Route path="/search" element={<Search />} />
              <Route path="/sermons" element={<Sermons />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </SettingsProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
