import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-10 text-2xl font-medium tracking-tight" {...props} />,
  h3: (props) => <h3 className="mt-8 text-xl font-medium" {...props} />,
  ul: (props) => <ul className="list-disc pl-6" {...props} />,
  ol: (props) => <ol className="list-decimal pl-6" {...props} />,
  pre: (props) => <pre className="overflow-auto bg-muted p-4 text-sm" {...props} />,
};

export function useMDXComponents() {
  return components;
}
