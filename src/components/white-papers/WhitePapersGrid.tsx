
import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, Building2, BrainCircuit, ShoppingBag, Code } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const formSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  jobTitle: z.string().min(2, 'Job title must be at least 2 characters'),
  industry: z.string().min(1, 'Please select an industry'),
});

const WhitePapersGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState('all');
  const [selectedPaper, setSelectedPaper] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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
  }, []);

  const whitePapers = [
    {
      id: "ai-implementation-guide",
      title: "The Complete Guide to Enterprise AI Implementation",
      excerpt: "A comprehensive roadmap for successfully implementing AI solutions across your organization.",
      image: "/lovable-uploads/0df20569-7099-4dc8-bc97-555c268143b9.png",
      category: "general",
      pages: "24 pages",
      tags: ["Implementation", "Strategy", "Enterprise"],
      fileSize: "2.1 MB"
    },
    {
      id: "financial-ai-transformation",
      title: "AI Transformation in Financial Services",
      excerpt: "How financial institutions are leveraging AI to improve customer experience and operational efficiency.",
      image: "/lovable-uploads/c75d9b5d-7614-422e-b397-052cbd356fa7.png",
      category: "financial-services",
      pages: "18 pages",
      tags: ["Banking", "Insurance", "Automation"],
      fileSize: "1.8 MB"
    },
    {
      id: "manufacturing-ai-integration",
      title: "Smart Manufacturing: AI Integration Best Practices",
      excerpt: "Bridging IT and OT systems with AI-powered solutions for modern manufacturing.",
      image: "/lovable-uploads/e222eb16-35ff-4f42-bf12-92d1facd20a0.png",
      category: "manufacturing",
      pages: "20 pages",
      tags: ["IoT", "Automation", "Industry 4.0"],
      fileSize: "2.3 MB"
    },
    {
      id: "retail-ai-personalization",
      title: "AI-Driven Personalization in Retail",
      excerpt: "Creating personalized customer experiences through intelligent AI systems.",
      image: "/lovable-uploads/67f7dcdb-97f5-4666-918f-c379d44c1545.png",
      category: "retail",
      pages: "16 pages",
      tags: ["Personalization", "Customer Experience", "MLOps"],
      fileSize: "1.6 MB"
    },
    {
      id: "ai-security-compliance",
      title: "AI Security and Compliance Framework",
      excerpt: "Ensuring security, privacy, and regulatory compliance in AI deployments.",
      image: "/lovable-uploads/10caf835-3557-42b4-ad3f-f4a415a8b748.png",
      category: "general",
      pages: "22 pages",
      tags: ["Security", "Compliance", "Governance"],
      fileSize: "2.0 MB"
    }
  ];

  const industries = [
    { id: 'all', name: 'All Industries', icon: BrainCircuit },
    { id: 'general', name: 'General', icon: FileText },
    { id: 'financial-services', name: 'Financial Services', icon: Building2 },
    { id: 'manufacturing', name: 'Manufacturing', icon: Code },
    { id: 'retail', name: 'Retail', icon: ShoppingBag }
  ];

  const categoryIcons: { [key: string]: any } = {
    "general": FileText,
    "financial-services": Building2,
    "manufacturing": Code,
    "retail": ShoppingBag,
  };

  const filteredWhitePapers = activeIndustry === 'all' 
    ? whitePapers 
    : whitePapers.filter(paper => paper.category === activeIndustry);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log('Form submitted:', values);
    console.log('Downloading:', selectedPaper?.title);
    // Here you would handle the download logic
    setIsDialogOpen(false);
    form.reset();
  };

  const handleDownload = (paper: any) => {
    setSelectedPaper(paper);
    setIsDialogOpen(true);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Explore Our White Papers
          </h2>
          <p className="text-gray-600 text-lg">
            Download comprehensive guides and insights on AI implementation 
            across various industries and use cases.
          </p>
        </div>

        {/* Industry Filter Bar */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 rounded-lg p-2 flex flex-wrap gap-2 max-w-4xl w-full md:w-auto overflow-x-auto">
            {industries.map((industry) => {
              const IconComponent = industry.icon;
              const isActive = activeIndustry === industry.id;
              return (
                <Button
                  key={industry.id}
                  onClick={() => setActiveIndustry(industry.id)}
                  variant={isActive ? "default" : "ghost"}
                  className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-2 rounded-md transition-all duration-200 text-xs md:text-sm flex-shrink-0 ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-transparent text-gray-600 hover:bg-white hover:text-blue-600'
                  }`}
                >
                  <IconComponent className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="font-medium whitespace-nowrap">{industry.name}</span>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWhitePapers.map((paper) => {
            const IconComponent = categoryIcons[paper.category] || BrainCircuit;
            return (
              <Card
                key={paper.id}
                className={`bg-white shadow-md rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col h-full ${
                  isVisible ? "animate-fade-in" : "opacity-0"
                }`}
              >
                <div className="w-full h-52 overflow-hidden">
                  <img
                    src={paper.image}
                    alt={`White paper cover: ${paper.title}`}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-blue-50 text-blue-500 border-0 rounded-full px-3 py-1 text-sm font-medium">
                      <IconComponent className="h-4 w-4 mr-1" />
                      {paper.category.replace('-', ' ')}
                    </Badge>
                    <span className="text-gray-500 text-sm">{paper.pages}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {paper.title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-grow">{paper.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {paper.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="bg-gray-100 text-gray-700 border-0 rounded-full px-2 py-0.5 text-xs font-medium"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{paper.fileSize}</span>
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
            );
          })}
        </div>

        {/* Show message when no white papers match the filter */}
        {filteredWhitePapers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No white papers found for the selected industry.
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
