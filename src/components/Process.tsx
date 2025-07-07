import { CalendarCheck, Search, Code, BarChart3 } from 'lucide-react';
const Process = () => {
  return <section id="process" className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Our Method
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            The 4-Step <span className="text-primary">AI Agent Development</span> Process
          </h2>
          <p className="text-lg text-muted-foreground">
            We've streamlined our AI agent services into a repeatable 4-step delivery model to ensure clarity, predictability, and fast results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {/* Step 1 */}
          <div className="bg-background rounded-lg p-6 shadow-sm border border-border relative">
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-medium">
              1
            </div>
            <Search className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-3">Discovery &amp; Design</h3>
            <p className="text-muted-foreground mb-4">Requirements analysis, architecture planning, and platform selection—leveraging Google Agentic Studio, Microsoft Copilot stack, and OpenAI APIs with GPT-4.1 and Claude 4 model options.</p>
            <p className="text-sm text-muted-foreground font-medium">
              <span className="text-foreground">Duration:</span> Week 1
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-background rounded-lg p-6 shadow-sm border border-border relative">
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-medium">
              2
            </div>
            <Code className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-3">Development &amp; 
Testing</h3>
            <p className="text-muted-foreground mb-4">Core agent build using Llama 4 and Mistral Small 3.1, prompt refinement powered by Cohere Command R+, and rapid iteration through LangChain testing loops.</p>
            <p className="text-sm text-muted-foreground font-medium">
              <span className="text-foreground">Duration:</span> Weeks 2-3
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-background rounded-lg p-6 shadow-sm border border-border relative">
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-medium">
              3
            </div>
            <BarChart3 className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-3">Integration &amp; 
Quality Assurance</h3>
            <p className="text-muted-foreground mb-4">Unify models with Pinecone knowledge search, Semantic Kernel orchestration, and Microsoft Graph APIs as needed. Run end-to-end testing and optimize for speed, compliance, and accuracy.</p>
            <p className="text-sm text-muted-foreground font-medium">
              <span className="text-foreground">Duration:</span> Week 4
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-background rounded-lg p-6 shadow-sm border border-border relative">
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-medium">
              4
            </div>
            <CalendarCheck className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-3">Deployment & Handover</h3>
            <p className="text-muted-foreground mb-4">Deploy on your preferred cloud—Google, Microsoft, or hybrid—via Dialogflow CX, Power Platform, or custom integrations. Final handoff includes documentation, training, and monitoring tools like MLflow.</p>
            <p className="text-sm text-muted-foreground font-medium">
              <span className="text-foreground">Duration:</span> End of Week 4
            </p>
          </div>
        </div>
      </div>
    </section>;
};
export default Process;