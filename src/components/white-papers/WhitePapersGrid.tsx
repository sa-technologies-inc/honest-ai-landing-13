
import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '@/integrations/supabase/client';

const formSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  jobTitle: z.string().min(2, 'Job title must be at least 2 characters'),
  industry: z.string().min(1, 'Please select an industry'),
});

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

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'select';
  required: boolean;
  options?: string[];
}

// Type guard function to safely convert JSON to FormField array
const isValidFormField = (field: any): field is FormField => {
  return (
    field &&
    typeof field === 'object' &&
    typeof field.id === 'string' &&
    typeof field.label === 'string' &&
    ['text', 'email', 'select'].includes(field.type) &&
    typeof field.required === 'boolean' &&
    (!field.options || Array.isArray(field.options))
  );
};

const convertJsonToFormFields = (jsonData: any): FormField[] => {
  const defaultFields: FormField[] = [
    { id: '1', label: 'First Name', type: 'text', required: true },
    { id: '2', label: 'Last Name', type: 'text', required: true },
    { id: '3', label: 'Email', type: 'email', required: true },
    { id: '4', label: 'Company', type: 'text', required: true },
    { id: '5', label: 'Job Title', type: 'text', required: true },
    { id: '6', label: 'Industry', type: 'select', required: true, options: [
      'Financial Services', 'Manufacturing', 'Retail', 'Healthcare', 'Technology', 'Government', 'Other'
    ]}
  ];

  if (!jsonData || !Array.isArray(jsonData)) {
    return defaultFields;
  }

  const validFields = jsonData.filter(isValidFormField);
  return validFields.length > 0 ? validFields : defaultFields;
};

const WhitePapersGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPaper, setSelectedPaper] = useState<WhitePaper | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [whitePapers, setWhitePapers] = useState<WhitePaper[]>([]);
  const [formFields, setFormFields] = useState<FormField[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      company: '',
      jobTitle: '',
      industry: '',
    },
  });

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

  const fetchFormFields = async (whitePaperId: string) => {
    try {
      const { data, error } = await supabase
        .from('white_paper_forms')
        .select('form_fields')
        .eq('white_paper_id', whitePaperId)
        .single();

      if (error) {
        console.error('Error fetching form fields:', error);
        setFormFields(convertJsonToFormFields(null));
        return;
      }

      // Use the type-safe conversion function
      setFormFields(convertJsonToFormFields(data?.form_fields));
    } catch (error) {
      console.error('Form fields fetch error:', error);
      setFormFields(convertJsonToFormFields(null));
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log('Form submitted:', values);
    console.log('Downloading:', selectedPaper?.title);
    
    if (selectedPaper) {
      // Save form submission
      try {
        const { error } = await supabase
          .from('form_submissions')
          .insert({
            white_paper_id: selectedPaper.id,
            form_data: values as any // Cast to Json type
          });

        if (error) {
          console.error('Error saving form submission:', error);
        }
      } catch (error) {
        console.error('Error saving form submission:', error);
      }

      // Trigger download
      const link = document.createElement('a');
      link.href = selectedPaper.file_url;
      link.download = `${selectedPaper.title}.pdf`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    
    setIsDialogOpen(false);
    form.reset();
  };

  const handleDownload = async (paper: WhitePaper) => {
    setSelectedPaper(paper);
    await fetchFormFields(paper.id);
    setIsDialogOpen(true);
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

      {/* Download Form Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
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
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="john.doe@company.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company</FormLabel>
                    <FormControl>
                      <Input placeholder="Company Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="jobTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Job Title" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Industry</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="financial-services">Financial Services</SelectItem>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="government">Government</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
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
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Download Now
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default WhitePapersGrid;
