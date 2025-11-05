-- Create profiles table for user information
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE,
  display_name TEXT,
  email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- Create reading plans table
CREATE TABLE IF NOT EXISTS public.reading_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  duration_days INTEGER NOT NULL,
  plan_data JSONB NOT NULL, -- Array of daily readings
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.reading_plans ENABLE ROW LEVEL SECURITY;

-- Reading plans are public (everyone can view)
CREATE POLICY "Anyone can view reading plans"
  ON public.reading_plans FOR SELECT
  USING (true);

-- Create user reading progress table
CREATE TABLE IF NOT EXISTS public.reading_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  plan_id UUID REFERENCES public.reading_plans(id) ON DELETE CASCADE,
  current_day INTEGER DEFAULT 1,
  completed_days INTEGER[] DEFAULT '{}',
  started_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, plan_id)
);

-- Enable RLS
ALTER TABLE public.reading_progress ENABLE ROW LEVEL SECURITY;

-- Users can only see their own progress
CREATE POLICY "Users can view their own progress"
  ON public.reading_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress"
  ON public.reading_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress"
  ON public.reading_progress FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own progress"
  ON public.reading_progress FOR DELETE
  USING (auth.uid() = user_id);

-- Create prayer journal table
CREATE TABLE IF NOT EXISTS public.prayer_journal (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  answered BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.prayer_journal ENABLE ROW LEVEL SECURITY;

-- Prayer journal policies
CREATE POLICY "Users can view their own prayers"
  ON public.prayer_journal FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own prayers"
  ON public.prayer_journal FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own prayers"
  ON public.prayer_journal FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own prayers"
  ON public.prayer_journal FOR DELETE
  USING (auth.uid() = user_id);

-- Create sermons table
CREATE TABLE IF NOT EXISTS public.sermons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  pastor TEXT NOT NULL,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration_minutes INTEGER,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.sermons ENABLE ROW LEVEL SECURITY;

-- Sermons are public (everyone can view)
CREATE POLICY "Anyone can view sermons"
  ON public.sermons FOR SELECT
  USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_reading_progress_updated_at
  BEFORE UPDATE ON public.reading_progress
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_prayer_journal_updated_at
  BEFORE UPDATE ON public.prayer_journal
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample reading plans
INSERT INTO public.reading_plans (title, description, duration_days, plan_data)
VALUES 
  (
    'New Testament in 90 Days',
    'Read through the entire New Testament in just 3 months',
    90,
    '{"dailyReadings": []}'
  ),
  (
    'Psalms & Proverbs 30 Day',
    'A month of wisdom and worship through Psalms and Proverbs',
    30,
    '{"dailyReadings": []}'
  ),
  (
    'Gospel of John',
    'Deep dive into the Gospel of John over 21 days',
    21,
    '{"dailyReadings": []}'
  );

-- Insert sample sermons
INSERT INTO public.sermons (title, pastor, description, video_url, thumbnail_url, duration_minutes, category)
VALUES
  (
    'The Power of Faith',
    'Jerry Eze',
    'Understanding how faith moves mountains in our daily lives',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    45,
    'Faith'
  ),
  (
    'Walking in Divine Purpose',
    'Nathaniel Bassey',
    'Discovering and fulfilling your God-given purpose',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    52,
    'Purpose'
  ),
  (
    'The Prayer of Breakthrough',
    'Joshua Selman',
    'How to pray prayers that bring breakthrough in every area',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    38,
    'Prayer'
  );

-- Enable realtime for prayer journal
ALTER PUBLICATION supabase_realtime ADD TABLE public.prayer_journal;
ALTER PUBLICATION supabase_realtime ADD TABLE public.reading_progress;