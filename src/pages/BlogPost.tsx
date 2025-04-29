
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, ArrowLeft, Share, Clock, Bookmark, BookmarkCheck } from 'lucide-react';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

// Blog data
const blogPosts = {
  "custom-ai-solutions-4-week-mvp": {
    title: "How Custom AI Solutions Are Transforming Business Operations: A 4-Week MVP Journey from Concept to Reality",
    date: "April 25, 2025",
    author: "Honest AI Team",
    readTime: "8 min read",
    coverImage: "https://images.unsplash.com/photo-1677442135167-fbacb02ae72d?q=80&w=1932&auto=format&fit=crop",
    relatedImages: [
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1740&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1740&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1740&auto=format&fit=crop"
    ],
    tags: ["Artificial Intelligence", "MVP Development", "Business Operations", "Digital Transformation"],
    content: [
      {
        type: "heading",
        text: "Introduction: AI That Moves Fast — and Works"
      },
      {
        type: "paragraph",
        text: "The world doesn't need more hype about artificial intelligence. It needs working, tangible, value-delivering solutions. For many business leaders, the promise of AI is clear: automation, smarter decisions, better customer experiences. But the path from concept to actual impact often feels fuzzy, complex, and out of reach."
      },
      {
        type: "paragraph",
        text: "That's why more organizations are turning to AI MVPs — fast, focused experiments designed to prove value in just weeks, not months. This blog explores a field-tested, replicable 4-week journey to bring a custom AI idea to life. These insights are inspired by strategic frameworks developed at Honest AI (Powered by SAT Labs), where creating a functional MVP or PoC within 4 weeks is a core execution strategy."
      },
      {
        type: "heading",
        text: "Why MVPs Are the Smartest Way to Build Custom AI"
      },
      {
        type: "paragraph",
        text: "AI projects are infamous for their failure rates. Long timelines, unclear ROI, and misalignment between technical teams and business stakeholders often stall progress. A full-scale rollout without proof-of-value is a high-risk gamble."
      },
      {
        type: "paragraph",
        text: "Enter the MVP: the leanest, fastest way to validate whether your AI idea has legs."
      },
      {
        type: "paragraph",
        text: "An AI MVP allows teams to:"
      },
      {
        type: "list",
        items: [
          "Test specific hypotheses (\"Can we automate this process?\")",
          "Explore model feasibility with real or synthetic data",
          "Engage business users early for feedback",
          "Build confidence across the organization"
        ]
      },
      {
        type: "paragraph",
        text: "And importantly, it keeps scope realistic. It isn't about building a polished product—it's about building something useful enough to answer: Should we invest more in this?"
      },
      {
        type: "paragraph",
        text: "At Honest AI (Powered by SAT Labs), we specialize in creating AI MVPs and PoCs in just 4 weeks that are fully functional and deliver tangible outcomes."
      },
      {
        type: "heading",
        text: "The 4-Week Journey: From Concept to Custom AI MVP"
      },
      {
        type: "heading",
        text: "Week 1: Discovery & Opportunity Shaping",
        level: 3
      },
      {
        type: "paragraph",
        text: "The first step is always about asking better questions."
      },
      {
        type: "paragraph",
        text: "Which problems are costing time, money, or customer trust? Where does your team struggle with repetitive or decision-heavy work? What data already exists that could power an intelligent solution?"
      },
      {
        type: "paragraph",
        text: "This week involves:"
      },
      {
        type: "list",
        items: [
          "Stakeholder workshops to identify AI-worthy opportunities",
          "Data landscape audit: what do we have, what do we need?",
          "Defining a clear success metric (e.g., \"Reduce support ticket triage time by 40%\")"
        ]
      },
      {
        type: "paragraph",
        text: "At Honest AI, week one starts with \"opportunity shaping\" — turning a vague desire for automation into a testable problem statement. By the end of the week, teams should have:"
      },
      {
        type: "list",
        items: [
          "A prioritized use case",
          "A problem-solution hypothesis",
          "A data feasibility snapshot",
          "A simple PoC charter"
        ]
      },
      {
        type: "heading",
        text: "Week 2: Solution Design & Technical Blueprint",
        level: 3
      },
      {
        type: "paragraph",
        text: "With the problem well-defined, it's time to design a lean, intelligent system that can test the hypothesis."
      },
      {
        type: "paragraph",
        text: "This includes:"
      },
      {
        type: "list",
        items: [
          "Choosing the right model approach (NLP, classification, retrieval-augmented generation, etc.)",
          "Mapping data pipelines and input/output formats",
          "Sketching the user interaction layer, if any (e.g., a chatbot or dashboard)"
        ]
      },
      {
        type: "paragraph",
        text: "At Honest AI, this phase often leverages modular frameworks to speed up design: plug-and-play components for language models, annotation, and vector search. The blueprint is reviewed by both technical and business stakeholders, so that feasibility and usability are aligned early."
      },
      {
        type: "heading",
        text: "Week 3: Build, Test & Tune",
        level: 3
      },
      {
        type: "paragraph",
        text: "Now it's time to build the MVP in earnest."
      },
      {
        type: "paragraph",
        text: "This sprint is tightly focused. Developers and data scientists collaborate to:"
      },
      {
        type: "list",
        items: [
          "Preprocess and ingest sample or synthetic data",
          "Fine-tune or connect pre-trained models",
          "Build workflows or interfaces to simulate real usage"
        ]
      },
      {
        type: "paragraph",
        text: "By mid-week, internal testing begins: does the AI work as expected? Does it handle edge cases reasonably? Is the output usable?"
      },
      {
        type: "paragraph",
        text: "Week three at Honest AI often includes rapid iteration loops. Test, adjust, improve — sometimes multiple times a day. Feedback is gathered from potential users to fine-tune prompts, outputs, or UX elements."
      },
      {
        type: "heading",
        text: "Week 4: Demo, Debrief & Decide",
        level: 3
      },
      {
        type: "paragraph",
        text: "The final week is about surfacing insights and guiding decisions."
      },
      {
        type: "paragraph",
        text: "A live demo is conducted with stakeholders. The MVP is evaluated against its original success metric. Teams discuss:"
      },
      {
        type: "list",
        items: [
          "What worked better than expected?",
          "What were the limitations?",
          "Should we scale, iterate, or pivot?"
        ]
      },
      {
        type: "paragraph",
        text: "Debrief sessions are just as important as the demo. At Honest AI, this is where the real value crystallizes: not just in the MVP's performance, but in how clearly it informs next steps."
      },
      {
        type: "paragraph",
        text: "Sometimes the MVP is scaled. Sometimes it's refined. And sometimes it shows that a different problem is more worth solving. All outcomes are useful—because they bring clarity."
      },
      {
        type: "heading",
        text: "What Makes a Great AI MVP (and What Doesn't)"
      },
      {
        type: "paragraph",
        text: "Not all MVPs are created equal. Based on patterns observed across various Honest AI sprints, here's what separates successful AI MVPs from those that stall:"
      },
      {
        type: "paragraph",
        text: "What works:"
      },
      {
        type: "list",
        items: [
          "A narrow, clearly defined problem",
          "Realistic expectations about output",
          "Direct access to relevant data",
          "Engagement from end users early on",
          "A team aligned on learning, not just shipping"
        ]
      },
      {
        type: "paragraph",
        text: "What doesn't:"
      },
      {
        type: "list",
        items: [
          "Vague goals like \"automate everything\"",
          "Trying to replicate enterprise-scale AI from the start",
          "Skipping over data quality issues",
          "Designing without any user input"
        ]
      },
      {
        type: "paragraph",
        text: "Our principle at Honest AI is simple: Achieve operational efficiency, maximize cost savings, and build a scalable future with every AI initiative you start."
      },
      {
        type: "heading",
        text: "What Happens After the MVP?"
      },
      {
        type: "paragraph",
        text: "This journey doesn't end in week four."
      },
      {
        type: "paragraph",
        text: "A successful MVP opens the door to deeper adoption:"
      },
      {
        type: "list",
        items: [
          "Connecting to live data streams",
          "Expanding use cases",
          "Adding monitoring and human-in-the-loop feedback",
          "Refining model performance"
        ]
      },
      {
        type: "paragraph",
        text: "At Honest AI (Powered by SAT Labs), MVPs are used as launchpads. The focus isn't just on proof-of-concept, but on creating reusable foundations: datasets, workflows, design patterns that make future AI efforts faster and better."
      },
      {
        type: "paragraph",
        text: "Even when an MVP isn't immediately production-ready, it generates learnings that inform the next move — and brings AI one step closer to everyday impact."
      },
      {
        type: "heading",
        text: "Expanding the Horizon: AI MVP Use Cases and Beyond"
      },
      {
        type: "paragraph",
        text: "What types of AI use cases are best suited for MVPs?"
      },
      {
        type: "list",
        items: [
          "Document Automation AI",
          "AI Chatbot Development",
          "Predictive Maintenance",
          "Fraud Detection and Risk Scoring",
          "Conversational AI for internal operations",
          "Knowledge Retrieval Systems"
        ]
      },
      {
        type: "paragraph",
        text: "And this is just the beginning — the potential to leverage AI MVPs spans across industries, from healthcare to logistics, education to finance."
      },
      {
        type: "heading",
        text: "A Smarter Way to Scale AI: Final Thoughts"
      },
      {
        type: "paragraph",
        text: "AI doesn't have to start with multi-million dollar projects or endless pilots."
      },
      {
        type: "paragraph",
        text: "Sometimes, it's about proving that an intelligent system can save 40% operational hours. Or that a chatbot can resolve 60% of employee queries autonomously. Or that document processing can be 10x faster and more accurate."
      },
      {
        type: "paragraph",
        text: "By focusing on fast, focused MVPs, organizations can drive efficiency, unlock savings, and build readiness for broader AI adoption."
      },
      {
        type: "paragraph",
        text: "When powered by principled strategies like those followed at Honest AI (Powered by SAT Labs), AI becomes a foundation for transformation, not just innovation."
      },
      {
        type: "cta",
        text: "Want to explore what a 4-week MVP sprint could look like for your team?"
      }
    ]
  }
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = slug ? blogPosts[slug] : null;
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  
  // Track scroll position for table of contents highlighting
  useEffect(() => {
    const handleScroll = () => {
      const headings = document.querySelectorAll('h2, h3');
      if (headings.length === 0) return;
      
      // Find the current section in view
      let current = "";
      headings.forEach((heading) => {
        const top = heading.getBoundingClientRect().top;
        if (top < 200) {
          current = heading.id;
        }
      });
      
      setActiveSection(current);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Generate table of contents from headings
  const generateTableOfContents = (content) => {
    const toc = [];
    content.forEach((item) => {
      if (item.type === "heading") {
        const id = item.text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        toc.push({
          id,
          text: item.text,
          level: item.level || 2
        });
      }
    });
    return toc;
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post?.title,
        url: window.location.href,
      }).catch(console.error);
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Blog Post Not Found</h1>
        <p className="mb-8">The blog post you're looking for doesn't exist.</p>
        <Link to="/blogs" className="text-primary hover:underline">
          Return to Blogs
        </Link>
      </div>
    );
  }

  const toc = generateTableOfContents(post.content);

  const renderContent = (content) => {
    return content.map((item, index) => {
      switch (item.type) {
        case 'heading':
          const headingId = item.text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          return item.level === 3 ? (
            <h3 id={headingId} key={index} className="text-xl font-bold mt-8 mb-3 scroll-mt-28">{item.text}</h3>
          ) : (
            <h2 id={headingId} key={index} className="text-2xl md:text-3xl font-bold mt-10 mb-4 scroll-mt-28">{item.text}</h2>
          );
        case 'paragraph':
          return <p key={index} className="my-4 text-lg leading-relaxed text-muted-foreground">{item.text}</p>;
        case 'list':
          return (
            <ul key={index} className="my-5 list-disc pl-6 space-y-2">
              {item.items.map((listItem, i) => (
                <li key={i} className="text-lg leading-relaxed text-muted-foreground">
                  <span className="text-foreground font-medium">{listItem.split(':')[0]}</span>
                  {listItem.includes(':') ? `: ${listItem.split(':').slice(1).join(':')}` : listItem}
                </li>
              ))}
            </ul>
          );
        case 'cta':
          return (
            <div key={index} className="my-10 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg text-center shadow-lg">
              <p className="text-2xl font-medium mb-6">{item.text}</p>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 py-6 text-base font-medium text-primary-foreground shadow-md transition-all hover:scale-105 hover:bg-primary/90 hover:shadow-lg"
              >
                Contact Us Today
              </a>
            </div>
          );
        default:
          return null;
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div 
        className="relative w-full h-[70vh] bg-cover bg-center flex items-center"
        style={{ backgroundImage: `url(${post.coverImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-2 text-white/80 mb-4">
              {post.tags.map((tag, index) => (
                <span key={index} className="px-3 py-1 text-xs rounded-full bg-white/10 backdrop-blur-sm">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-3xl leading-tight">{post.title}</h1>
            <div className="flex flex-wrap items-center text-white/90 mt-6 gap-4">
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                <span className="text-lg">{post.date}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                <span className="text-lg">{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-grow py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="lg:flex lg:gap-12">
            {/* Left sidebar - Table of Contents */}
            <div className="hidden lg:block w-64 sticky top-28 self-start max-h-[calc(100vh-8rem)] overflow-auto">
              <div className="bg-muted/30 p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-bold mb-4">Table of Contents</h4>
                <nav>
                  <ul className="space-y-2">
                    {toc.map((heading) => (
                      <li key={heading.id} className="my-1">
                        <a 
                          href={`#${heading.id}`}
                          className={`block py-1 pl-${heading.level === 3 ? '4' : '0'} border-l-2 transition-colors hover:text-primary ${
                            activeSection === heading.id 
                              ? 'border-primary text-primary font-medium'
                              : 'border-transparent text-muted-foreground'
                          }`}
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
            
            {/* Main content */}
            <div className="flex-1">
              <div className="max-w-3xl mx-auto">
                <Link 
                  to="/blogs" 
                  className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to blogs
                </Link>

                {/* Author info */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                      <span className="font-bold text-primary">HA</span>
                    </div>
                    <div>
                      <p className="font-medium">{post.author}</p>
                      <p className="text-sm text-muted-foreground">AI Solutions Specialist</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={handleBookmark} 
                      className="p-2 rounded-full hover:bg-muted transition-colors"
                      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark this article"}
                    >
                      {isBookmarked ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
                    </button>
                    <button 
                      onClick={handleShare}
                      className="p-2 rounded-full hover:bg-muted transition-colors"
                      aria-label="Share this article"
                    >
                      <Share className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <article className="prose prose-lg max-w-none">
                  {renderContent(post.content)}
                </article>

                {/* Related Images Carousel */}
                {post.relatedImages && post.relatedImages.length > 0 && (
                  <div className="my-12">
                    <h3 className="text-2xl font-bold mb-6">Related Visuals</h3>
                    <Carousel className="w-full">
                      <CarouselContent>
                        {post.relatedImages.map((img, idx) => (
                          <CarouselItem key={idx}>
                            <div className="p-1">
                              <Card>
                                <CardContent className="p-0">
                                  <AspectRatio ratio={16/9}>
                                    <img 
                                      src={img} 
                                      alt={`AI Solutions visual ${idx + 1}`}
                                      className="rounded-md object-cover w-full h-full"
                                    />
                                  </AspectRatio>
                                </CardContent>
                              </Card>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="md:-left-8" />
                      <CarouselNext className="md:-right-8" />
                    </Carousel>
                  </div>
                )}
                
                {/* Tags */}
                <div className="mt-12">
                  <h3 className="text-lg font-medium mb-4">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <Link key={index} to={`/blogs/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}>
                        <div className="px-4 py-2 bg-muted rounded-full text-sm hover:bg-muted/70 transition-colors">
                          {tag}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
