import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, X, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'select';
  required: boolean;
  options?: string[];
}

const WhitePaperUpload = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    pages: '',
    fileSize: '',
    tags: ''
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [formFields, setFormFields] = useState<FormField[]>([
    { id: '1', label: 'First Name', type: 'text', required: true },
    { id: '2', label: 'Last Name', type: 'text', required: true },
    { id: '3', label: 'Email', type: 'email', required: true },
    { id: '4', label: 'Company', type: 'text', required: true },
    { id: '5', label: 'Job Title', type: 'text', required: true },
    { id: '6', label: 'Industry', type: 'select', required: true, options: [
      'Financial Services', 'Manufacturing', 'Retail', 'Healthcare', 'Technology', 'Government', 'Other'
    ]}
  ]);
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

  const addFormField = () => {
    const newField: FormField = {
      id: Date.now().toString(),
      label: '',
      type: 'text',
      required: false
    };
    setFormFields([...formFields, newField]);
  };

  const updateFormField = (id: string, updates: Partial<FormField>) => {
    setFormFields(fields => 
      fields.map(field => 
        field.id === id ? { ...field, ...updates } : field
      )
    );
  };

  const removeFormField = (id: string) => {
    setFormFields(fields => fields.filter(field => field.id !== id));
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

      // Save form configuration - convert FormField[] to Json
      const { error: formError } = await supabase
        .from('white_paper_forms')
        .insert({
          white_paper_id: whitePaper.id,
          form_fields: formFields as any // Cast to Json type
        });

      if (formError) {
        setMessage({ type: 'error', text: 'Failed to save form configuration: ' + formError.message });
        setIsLoading(false);
        return;
      }

      setMessage({ type: 'success', text: 'White paper uploaded successfully!' });
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        pages: '',
        fileSize: '',
        tags: ''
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

      {/* Download Form Configuration */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Download Form Fields</h3>
            <Button type="button" onClick={addFormField} variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Field
            </Button>
          </div>
          
          <div className="space-y-4">
            {formFields.map((field) => (
              <div key={field.id} className="border rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <Label>Field Label</Label>
                    <Input
                      value={field.label}
                      onChange={(e) => updateFormField(field.id, { label: e.target.value })}
                      placeholder="Enter field label"
                    />
                  </div>
                  <div>
                    <Label>Field Type</Label>
                    <select
                      value={field.type}
                      onChange={(e) => updateFormField(field.id, { type: e.target.value as FormField['type'] })}
                      className="w-full px-3 py-2 border rounded-md"
                    >
                      <option value="text">Text</option>
                      <option value="email">Email</option>
                      <option value="select">Select</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={field.required}
                      onChange={(e) => updateFormField(field.id, { required: e.target.checked })}
                      className="h-4 w-4"
                    />
                    <Label>Required</Label>
                  </div>
                  <div className="flex items-center">
                    <Button
                      type="button"
                      onClick={() => removeFormField(field.id)}
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                {field.type === 'select' && (
                  <div className="mt-2">
                    <Label>Options (comma separated)</Label>
                    <Input
                      value={field.options?.join(', ') || ''}
                      onChange={(e) => updateFormField(field.id, { 
                        options: e.target.value.split(',').map(opt => opt.trim()).filter(opt => opt)
                      })}
                      placeholder="Option 1, Option 2, Option 3"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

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
