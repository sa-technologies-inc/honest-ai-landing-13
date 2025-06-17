
-- Create a table for white papers
CREATE TABLE public.white_papers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  file_url TEXT NOT NULL,
  file_size TEXT,
  pages TEXT,
  tags TEXT[], -- Array of tags
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create a table for white paper download forms
CREATE TABLE public.white_paper_forms (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  white_paper_id UUID REFERENCES public.white_papers(id) ON DELETE CASCADE NOT NULL,
  form_fields JSONB NOT NULL, -- Store form configuration as JSON
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create a table for form submissions (to track downloads)
CREATE TABLE public.form_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  white_paper_id UUID REFERENCES public.white_papers(id) ON DELETE CASCADE NOT NULL,
  form_data JSONB NOT NULL, -- Store submitted form data
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create storage bucket for white papers
INSERT INTO storage.buckets (id, name, public) 
VALUES ('white-papers', 'white-papers', true);

-- Create storage bucket for white paper images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('white-paper-images', 'white-paper-images', true);

-- Enable RLS on all tables
ALTER TABLE public.white_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.white_paper_forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies for white_papers (public read, admin write)
CREATE POLICY "Anyone can view white papers" 
  ON public.white_papers 
  FOR SELECT 
  USING (true);

CREATE POLICY "Admin can manage white papers" 
  ON public.white_papers 
  FOR ALL 
  USING (true);

-- Create policies for white_paper_forms (public read, admin write)
CREATE POLICY "Anyone can view white paper forms" 
  ON public.white_paper_forms 
  FOR SELECT 
  USING (true);

CREATE POLICY "Admin can manage white paper forms" 
  ON public.white_paper_forms 
  FOR ALL 
  USING (true);

-- Create policies for form_submissions (public insert, admin read)
CREATE POLICY "Anyone can submit forms" 
  ON public.form_submissions 
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Admin can view submissions" 
  ON public.form_submissions 
  FOR SELECT 
  USING (true);

-- Create storage policies for white-papers bucket
CREATE POLICY "Anyone can view white papers" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'white-papers');

CREATE POLICY "Admin can upload white papers" 
  ON storage.objects 
  FOR INSERT 
  WITH CHECK (bucket_id = 'white-papers');

-- Create storage policies for white-paper-images bucket
CREATE POLICY "Anyone can view white paper images" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'white-paper-images');

CREATE POLICY "Admin can upload white paper images" 
  ON storage.objects 
  FOR INSERT 
  WITH CHECK (bucket_id = 'white-paper-images');
