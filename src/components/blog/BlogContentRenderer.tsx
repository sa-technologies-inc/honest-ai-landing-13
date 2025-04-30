
interface ContentBlock {
  type: string;
  text?: string;
  items?: string[];
}

interface BlogContentRendererProps {
  content: ContentBlock[];
}

export const BlogContentRenderer = ({ content }: BlogContentRendererProps) => {
  return (
    <div className="prose prose-lg max-w-none">
      {content.map((block, index) => {
        if (block.type === "heading") {
          return <h2 key={index} className="text-2xl font-bold mt-8 mb-4">{block.text}</h2>;
        }
        if (block.type === "subheading") {
          return <h3 key={index} className="text-xl font-semibold mt-6 mb-3">{block.text}</h3>;
        }
        if (block.type === "paragraph") {
          return <p key={index} className="mb-4">{block.text}</p>;
        }
        if (block.type === "list" && block.items) {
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
  );
};
