
import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FileText, Download } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

const formSchema = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  jobTitle: '',
  industry: '',
};

interface WhitePaper {
  id: string;
  title: string;
  description: string;
  image_url: string;
  file_url: string;
  file_size: string;
  pages: string;
  tags: string[];
}

const WhitePapersGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPaper, setSelectedPaper] = useState<WhitePaper | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [whitePapers, setWhitePapers] = useState<WhitePaper[]>([]);
  const [iframeCode, setIframeCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsVisible(true);
    fetchWhitePapers();
  }, []);

  const fetchWhitePapers = async () => {
    try {
      const { data, error } = await supabase
        .from('white_papers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching white papers:', error);
        return;
      }

      setWhitePapers(data || []);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchIframeCode = async (whitePaperId: string) => {
    try {
      const { data, error } = await supabase
        .from('white_paper_forms')
        .select('form_fields')
        .eq('white_paper_id', whitePaperId)
        .single();

      if (error) {
        console.error('Error fetching iframe code:', error);
        setIframeCode('');
        return;
      }

      // Extract iframe code from form_fields
      if (data?.form_fields && typeof data.form_fields === 'object' && 'iframe_code' in data.form_fields) {
        setIframeCode(data.form_fields.iframe_code as string || '');
      } else {
        setIframeCode('');
      }
    } catch (error) {
      console.error('Iframe code fetch error:', error);
      setIframeCode('');
    }
  };

  const handleDownload = async (paper: WhitePaper) => {
    setSelectedPaper(paper);
    await fetchIframeCode(paper.id);
    
    // If no iframe code is found, directly download the file
    if (!iframeCode || iframeCode.trim() === '') {
      const link = document.createElement('a');
      link.href = paper.file_url;
      link.download = `${paper.title}.pdf`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setIsDialogOpen(true);
    }
  };

  const handleDirectDownload = () => {
    if (selectedPaper) {
      const link = document.createElement('a');
      link.href = selectedPaper.file_url;
      link.download = `${selectedPaper.title}.pdf`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    setIsDialogOpen(false);
  };

  if (isLoading) {
    return (
      <section id="white-papers-grid" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="text-lg">Loading white papers...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="white-papers-grid" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our White Papers
          </h2>
          <p className="text-gray-600 text-lg">
            Download years of experience and insights on AI implementation 
            across various industries and use cases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whitePapers.map((paper) => (
            <Card
              key={paper.id}
              className={`bg-white shadow-md rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col h-full ${
                isVisible ? "animate-fade-in" : "opacity-0"
              }`}
            >
              <div className="w-full h-52 overflow-hidden">
                {paper.image_url ? (
                  <img
                    src={paper.image_url}
                    alt={`White paper cover: ${paper.title}`}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <FileText className="h-16 w-16 text-gray-400" />
                  </div>
                )}
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="bg-blue-50 text-blue-500 border-0 rounded-full px-3 py-1 text-sm font-medium">
                    <FileText className="h-4 w-4 mr-1" />
                    White Paper
                  </Badge>
                  {paper.pages && <span className="text-gray-500 text-sm">{paper.pages}</span>}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {paper.title}
                </h3>
                <p className="text-gray-600 mb-4 flex-grow">{paper.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {paper.tags?.map((tag: string) => (
                    <Badge
                      key={tag}
                      className="bg-gray-100 text-gray-700 border-0 rounded-full px-2 py-0.5 text-xs font-medium"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  {paper.file_size && <span>{paper.file_size}</span>}
                  <span>PDF Format</span>
                </div>
                <div className="mt-auto">
                  <Button 
                    onClick={() => handleDownload(paper)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Show message when no white papers are available */}
        {whitePapers.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              White papers will be available soon. Check back later for comprehensive AI insights and guides.
            </p>
          </div>
        )}
      </div>

      {/* Zoho Form Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-gray-800">
              Download White Paper
            </DialogTitle>
          </DialogHeader>
          <div className="mb-4">
            <p className="text-gray-600">
              Please fill out the form below to download: 
              <span className="font-medium"> {selectedPaper?.title}</span>
            </p>
          </div>
          
          {iframeCode ? (
            <div className="space-y-4">
              <div 
                className="w-full h-96 overflow-auto border rounded-lg"
                dangerouslySetInnerHTML={{ __html: iframeCode }}
              />
              <div className="flex gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleDirectDownload}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  Skip Form & Download
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No form configured for this white paper.</p>
              <Button 
                onClick={handleDirectDownload}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Download Now
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default WhitePapersGrid;
