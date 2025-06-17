
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

const WhitePaperUpload = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    pages: '',
    fileSize: '',
    tags: '',
    iframeCode: ''
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (type: 'image' | 'pdf', file: File | null) => {
    if (type === 'image') {
      setImageFile(file);
    } else {
      setPdfFile(file);
    }
  };

  const uploadFile = async (file: File, bucket: string): Promise<string | null> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file);

    if (error) {
      console.error('Upload error:', error);
      return null;
    }

    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (!pdfFile) {
        setMessage({ type: 'error', text: 'Please select a PDF file' });
        setIsLoading(false);
        return;
      }

      // Upload files
      let imageUrl = null;
      let pdfUrl = null;

      if (imageFile) {
        imageUrl = await uploadFile(imageFile, 'white-paper-images');
        if (!imageUrl) {
          setMessage({ type: 'error', text: 'Failed to upload image' });
          setIsLoading(false);
          return;
        }
      }

      pdfUrl = await uploadFile(pdfFile, 'white-papers');
      if (!pdfUrl) {
        setMessage({ type: 'error', text: 'Failed to upload PDF' });
        setIsLoading(false);
        return;
      }

      // Save white paper to database
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      
      const { data: whitePaper, error: wpError } = await supabase
        .from('white_papers')
        .insert({
          title: formData.title,
          description: formData.description,
          image_url: imageUrl,
          file_url: pdfUrl,
          file_size: formData.fileSize,
          pages: formData.pages,
          tags: tagsArray
        })
        .select()
        .single();

      if (wpError) {
        setMessage({ type: 'error', text: 'Failed to save white paper: ' + wpError.message });
        setIsLoading(false);
        return;
      }

      if (!whitePaper) {
        setMessage({ type: 'error', text: 'Failed to create white paper' });
        setIsLoading(false);
        return;
      }

      // Save iframe code if provided
      if (formData.iframeCode.trim()) {
        const { error: formError } = await supabase
          .from('white_paper_forms')
          .insert({
            white_paper_id: whitePaper.id,
            form_fields: { iframe_code: formData.iframeCode } as any
          });

        if (formError) {
          setMessage({ type: 'error', text: 'Failed to save iframe code: ' + formError.message });
          setIsLoading(false);
          return;
        }
      }

      setMessage({ type: 'success', text: 'White paper uploaded successfully!' });
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        pages: '',
        fileSize: '',
        tags: '',
        iframeCode: ''
      });
      setImageFile(null);
      setPdfFile(null);

    } catch (error) {
      console.error('Upload error:', error);
      setMessage({ type: 'error', text: 'An error occurred during upload' });
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="pages">Number of Pages</Label>
          <Input
            id="pages"
            value={formData.pages}
            onChange={(e) => handleInputChange('pages', e.target.value)}
            placeholder="e.g., 25 pages"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description *</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          rows={3}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fileSize">File Size</Label>
          <Input
            id="fileSize"
            value={formData.fileSize}
            onChange={(e) => handleInputChange('fileSize', e.target.value)}
            placeholder="e.g., 2.5 MB"
          />
        </div>
        <div>
          <Label htmlFor="tags">Tags (comma separated)</Label>
          <Input
            id="tags"
            value={formData.tags}
            onChange={(e) => handleInputChange('tags', e.target.value)}
            placeholder="e.g., AI, Strategy, Implementation"
          />
        </div>
      </div>

      {/* File Uploads */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Cover Image</Label>
          <div className="mt-2">
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileChange('image', e.target.files?.[0] || null)}
            />
            {imageFile && (
              <p className="text-sm text-gray-600 mt-1">
                Selected: {imageFile.name}
              </p>
            )}
          </div>
        </div>
        <div>
          <Label>PDF File *</Label>
          <div className="mt-2">
            <Input
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileChange('pdf', e.target.files?.[0] || null)}
              required
            />
            {pdfFile && (
              <p className="text-sm text-gray-600 mt-1">
                Selected: {pdfFile.name}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Zoho Form iframe Code */}
      <div>
        <Label htmlFor="iframeCode">Zoho Form iframe Code (Optional)</Label>
        <Textarea
          id="iframeCode"
          value={formData.iframeCode}
          onChange={(e) => handleInputChange('iframeCode', e.target.value)}
          rows={4}
          placeholder="Paste your Zoho form iframe code here..."
          className="font-mono text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          If provided, this iframe will be displayed in a popup when users click the download button.
        </p>
      </div>

      {message.text && (
        <Alert className={message.type === 'error' ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}>
          <AlertDescription className={message.type === 'error' ? 'text-red-600' : 'text-green-600'}>
            {message.text}
          </AlertDescription>
        </Alert>
      )}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? (
          <>
            <Upload className="h-4 w-4 mr-2 animate-spin" />
            Uploading...
          </>
        ) : (
          <>
            <Upload className="h-4 w-4 mr-2" />
            Upload White Paper
          </>
        )}
      </Button>
    </form>
  );
};

export default WhitePaperUpload;
