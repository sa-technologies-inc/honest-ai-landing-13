
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, Download, Trash2, Edit } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface WhitePaper {
  id: string;
  title: string;
  description: string;
  image_url: string;
  file_url: string;
  file_size: string;
  pages: string;
  tags: string[];
  created_at: string;
}

const WhitePapersList = () => {
  const [whitePapers, setWhitePapers] = useState<WhitePaper[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchWhitePapers();
  }, []);

  const fetchWhitePapers = async () => {
    try {
      const { data, error } = await supabase
        .from('white_papers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setMessage({ type: 'error', text: 'Failed to fetch white papers: ' + error.message });
        return;
      }

      setWhitePapers(data || []);
    } catch (error) {
      console.error('Fetch error:', error);
      setMessage({ type: 'error', text: 'An error occurred while fetching white papers' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingId(id);
    try {
      // First, delete any associated form data
      const { error: formError } = await supabase
        .from('white_paper_forms')
        .delete()
        .eq('white_paper_id', id);

      if (formError) {
        console.error('Error deleting form data:', formError);
      }

      // Delete any form submissions
      const { error: submissionError } = await supabase
        .from('form_submissions')
        .delete()
        .eq('white_paper_id', id);

      if (submissionError) {
        console.error('Error deleting form submissions:', submissionError);
      }

      // Finally, delete the white paper
      const { error } = await supabase
        .from('white_papers')
        .delete()
        .eq('id', id);

      if (error) {
        setMessage({ type: 'error', text: 'Failed to delete white paper: ' + error.message });
        return;
      }

      setMessage({ type: 'success', text: 'White paper deleted successfully' });
      fetchWhitePapers(); // Refresh the list
    } catch (error) {
      console.error('Delete error:', error);
      setMessage({ type: 'error', text: 'An error occurred while deleting' });
    } finally {
      setDeletingId(null);
    }
  };

  const handleDownload = (fileUrl: string, title: string) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = `${title}.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return <div className="text-center py-8">Loading white papers...</div>;
  }

  return (
    <div className="space-y-6">
      {message.text && (
        <Alert className={message.type === 'error' ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}>
          <AlertDescription className={message.type === 'error' ? 'text-red-600' : 'text-green-600'}>
            {message.text}
          </AlertDescription>
        </Alert>
      )}

      {whitePapers.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No white papers uploaded yet.
        </div>
      ) : (
        <div className="space-y-4">
          {whitePapers.map((paper) => (
            <Card key={paper.id}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Image */}
                  <div className="w-full md:w-32 h-40 md:h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    {paper.image_url ? (
                      <img
                        src={paper.image_url}
                        alt={paper.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-gray-800">{paper.title}</h3>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleDownload(paper.file_url, paper.title)}
                          variant="outline"
                          size="sm"
                          title="Download PDF"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          onClick={() => handleDelete(paper.id, paper.title)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          disabled={deletingId === paper.id}
                          title="Delete white paper"
                        >
                          {deletingId === paper.id ? (
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-3 line-clamp-2">{paper.description}</p>

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                      {paper.pages && <span>{paper.pages}</span>}
                      {paper.file_size && <span>{paper.file_size}</span>}
                      <span>Uploaded: {new Date(paper.created_at).toLocaleDateString()}</span>
                    </div>

                    {/* Tags */}
                    {paper.tags && paper.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {paper.tags.map((tag, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default WhitePapersList;
