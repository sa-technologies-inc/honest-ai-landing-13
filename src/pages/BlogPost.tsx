
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CalendarIcon, ClockIcon, BookmarkIcon, ShareIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

// Blog post content
const blogPosts = {
  'custom-ai-solutions-4-week-mvp': {
    title: 'Custom AI Solutions: How to Build a Working MVP in Just 4 Weeks',
    description: 'Learn how our agile approach to AI development delivers functional AI solutions in a fraction of the time of traditional consulting engagements.',
    date: 'April 25, 2025',
    readTime: '5 min read',
    category: 'AI Development',
    image: '/placeholder.svg',
    author: {
      name: 'Alex Rodriguez',
      title: 'Lead AI Engineer',
      avatar: '/placeholder.svg',
      bio: 'Alex has 10+ years of experience in developing AI solutions for enterprises and startups. He specializes in rapid prototyping and production-ready AI systems.'
    },
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "In the rapidly evolving landscape of artificial intelligence, businesses need solutions that can be implemented quickly to stay competitive. Yet many AI projects take months or even years to move from concept to deployment, often resulting in solutions that are outdated before they ever reach production."
      },
      {
        type: "paragraph",
        text: "At HonestAI, we've developed a methodology that allows us to deliver custom AI solutions in just 4 weeks. This isn't about cutting corners or delivering half-baked products—it's about focusing on what matters most: creating functional AI systems that solve real business problems efficiently."
      },
      {
        type: "heading",
        text: "Why Traditional AI Development Takes So Long"
      },
      {
        type: "paragraph",
        text: "Before diving into our approach, it's worth understanding why AI projects typically take so long to complete:"
      },
      {
        type: "list",
        items: [
          "Scope creep and unclear requirements",
          "Overemphasis on theoretical perfection over practical utility",
          "Complex approval processes and bureaucratic overhead",
          "Too much focus on infrastructure instead of business logic",
          "Data quality issues discovered late in the process"
        ]
      },
      {
        type: "heading",
        text: "Our 4-Week Development Model"
      },
      {
        type: "paragraph",
        text: "Our approach breaks down the development process into four distinct weeks, each with a specific focus:"
      },
      {
        type: "subheading",
        text: "Week 1: Discovery & Definition"
      },
      {
        type: "list",
        items: [
          "Test specific hypotheses (\"Can we automate this process?\")",
          "Explore model feasibility with real or synthetic data",
          "Engage business users early for feedback",
          "Define clear success metrics and evaluation criteria",
          "Establish the minimum feature set for a valuable MVP"
        ]
      },
      {
        type: "subheading",
        text: "Week 2: Prototype Development"
      },
      {
        type: "list",
        items: [
          "Build a working prototype using rapid development tools",
          "Focus on core functionality rather than perfect UI/UX",
          "Integrate with existing systems via simple APIs",
          "Implement basic error handling and monitoring",
          "Daily check-ins with stakeholders to ensure alignment"
        ]
      },
      {
        type: "subheading",
        text: "Week 3: Testing & Refinement"
      },
      {
        type: "list",
        items: [
          "Test with real-world data and scenarios",
          "Refine model performance and accuracy",
          "Address critical bugs and usability issues",
          "Document system architecture and components",
          "Prepare deployment strategy and requirements"
        ]
      },
      {
        type: "subheading",
        text: "Week 4: Deployment & Handover"
      },
      {
        type: "list",
        items: [
          "Deploy solution to production environment",
          "Conduct user training and knowledge transfer",
          "Set up monitoring and alerting systems",
          "Document future enhancement opportunities",
          "Establish ongoing support and maintenance plan"
        ]
      },
      {
        type: "heading",
        text: "Key Success Factors"
      },
      {
        type: "paragraph",
        text: "Several factors make our 4-week approach possible and successful:"
      },
      {
        type: "list",
        items: [
          "Pre-built components and accelerators for common AI tasks",
          "Small, experienced teams with decision-making authority",
          "Daily communication and rapid feedback loops",
          "Focus on business value rather than technological elegance",
          "Acceptance of the 80/20 rule—delivering the vital 80% of functionality in 20% of the time"
        ]
      },
      {
        type: "heading",
        text: "Real-World Example: Document Processing Automation"
      },
      {
        type: "paragraph",
        text: "To illustrate our approach, consider a recent project for a financial services client who needed to automate their document processing workflow:"
      },
      {
        type: "list",
        items: [
          "Week 1: We identified the document types to support (invoices, receipts, contracts), determined the key data points to extract, and set accuracy targets.",
          "Week 2: We built a prototype using pre-trained document understanding models, customized for their specific document formats.",
          "Week 3: We tested with 200+ real documents, refined the extraction rules, and improved accuracy from 82% to 94%.",
          "Week 4: We deployed the solution to their cloud environment, integrated with their document management system via API, and trained their team."
        ]
      },
      {
        type: "paragraph",
        text: "The result? A document processing solution that reduced manual data entry by 85% and improved data accuracy by 30%, deployed and delivering value in just four weeks."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "Building custom AI solutions doesn't have to be a lengthy, expensive process. By focusing on business outcomes, embracing iterative development, and leveraging proven components, we can deliver working AI solutions in just 4 weeks."
      },
      {
        type: "paragraph",
        text: "While this approach may not be suitable for every AI challenge, particularly those requiring novel research or extremely high reliability (like medical diagnosis or autonomous vehicles), it works remarkably well for the majority of business applications."
      },
      {
        type: "paragraph",
        text: "Ready to see how a 4-week AI project could transform your business? Contact us today to discuss your specific needs and how our approach can help you achieve rapid results."
      }
    ],
    relatedPosts: [
      {
        slug: 'enterprise-ai-security',
        title: 'Enterprise-Grade Security for AI Applications',
        image: '/placeholder.svg'
      },
      {
        slug: 'ai-in-government',
        title: 'How Government Agencies Are Using AI to Improve Public Services',
        image: '/placeholder.svg'
      }
    ]
  }
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = slug ? blogPosts[slug as keyof typeof blogPosts] : null;
  
  useEffect(() => {
    // Scroll to top when the page loads
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow container mx-auto px-6 py-32 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Blog Post Not Found</h1>
            <p className="mb-8 text-muted-foreground">The blog post you're looking for doesn't exist or has been moved.</p>
            <Button asChild>
              <a href="/blogs">Back to Blogs</a>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-16">
        <article className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            {/* Category */}
            <div className="mb-4">
              <span className="inline-block py-1 px-3 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
                {post.category}
              </span>
            </div>
            
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
              {post.title}
            </h1>
            
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <CalendarIcon className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <ClockIcon className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
            
            {/* Featured Image */}
            <div className="mb-8 rounded-lg overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-64 md:h-96 object-cover" 
              />
            </div>
            
            {/* Author */}
            <div className="flex items-center gap-4 p-4 border border-border rounded-lg mb-8 bg-card/50">
              <img 
                src={post.author.avatar} 
                alt={post.author.name} 
                className="w-16 h-16 rounded-full object-cover" 
              />
              <div>
                <p className="font-medium">{post.author.name}</p>
                <p className="text-sm text-muted-foreground mb-1">{post.author.title}</p>
                <p className="text-sm">{post.author.bio}</p>
              </div>
            </div>
            
            {/* Social Sharing */}
            <div className="flex justify-end gap-2 mb-8">
              <Button variant="outline" size="sm" className="gap-1">
                <BookmarkIcon className="h-4 w-4" /> Save
              </Button>
              <Button variant="outline" size="sm" className="gap-1">
                <ShareIcon className="h-4 w-4" /> Share
              </Button>
            </div>
            
            {/* Content */}
            <div className="prose prose-lg max-w-none">
              {post.content.map((block, index) => {
                if (block.type === "heading") {
                  return <h2 key={index} className="text-2xl font-bold mt-8 mb-4">{block.text}</h2>;
                }
                if (block.type === "subheading") {
                  return <h3 key={index} className="text-xl font-semibold mt-6 mb-3">{block.text}</h3>;
                }
                if (block.type === "paragraph") {
                  return <p key={index} className="mb-4">{block.text}</p>;
                }
                if (block.type === "list") {
                  return (
                    <ul key={index} className="list-disc pl-6 mb-6 space-y-2">
                      {block.items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                return null;
              })}
            </div>
            
            {/* CTA */}
            <div className="mt-12 mb-8 p-6 bg-primary/10 rounded-lg border border-primary/20">
              <h3 className="text-xl font-semibold mb-3">Ready to build your AI solution in 4 weeks?</h3>
              <p className="mb-4">Contact us today to discuss how our rapid development approach can help you achieve your AI goals quickly and effectively.</p>
              <Button asChild>
                <a href="#contact">Get Started</a>
              </Button>
            </div>
            
            {/* Related Posts */}
            {post.relatedPosts && post.relatedPosts.length > 0 && (
              <div className="mt-12">
                <h3 className="text-xl font-semibold mb-6">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {post.relatedPosts.map((relatedPost) => (
                    <a 
                      key={relatedPost.slug} 
                      href={`/blogs/${relatedPost.slug}`}
                      className="group flex gap-4 items-center p-4 rounded-lg border border-border hover:border-primary/20 transition-all hover:bg-card"
                    >
                      <img 
                        src={relatedPost.image} 
                        alt={relatedPost.title} 
                        className="w-16 h-16 rounded object-cover"
                      />
                      <h4 className="font-medium group-hover:text-primary transition-colors">
                        {relatedPost.title}
                      </h4>
                    </a>
                  ))}
                </div>
              </div>
            )}
            
            {/* Navigation */}
            <div className="mt-12 flex justify-between">
              <Button variant="outline" asChild className="gap-2">
                <a href="/blogs">
                  <ChevronLeft className="h-4 w-4" />
                  Back to Blogs
                </a>
              </Button>
            </div>
          </div>
        </article>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPost;
