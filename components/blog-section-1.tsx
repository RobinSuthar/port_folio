"use client";

import { ArrowRightIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const BlogSection1 = () => {
  const blogs = [
    {
      id: 1,
      image: "https://ui.shadcn.com/placeholder.svg",
      category: "Technology",
      title: "AI Development Catalysts",
      description:
        "Exploring how AI-driven tools are transforming software development workflows and accelerating innovation.",
    },
    {
      id: 2,
      image: "https://ui.shadcn.com/placeholder.svg",
      category: "Lifestyle",
      title: "Minimalist Living Guide",
      description:
        "Minimalist living approaches that can help reduce stress and create more meaningful daily experiences.",
    },
    {
      id: 3,
      image: "https://ui.shadcn.com/placeholder.svg",
      category: "Design",
      title: "Accessible UI Trends",
      description:
        "How modern UI trends are embracing accessibility while maintaining sleek, intuitive user experiences.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 lg:max-w-7xl">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {blogs.map((blog) => (
          <Card key={blog.id} className="overflow-hidden py-0">
            <CardContent className="px-0">
              {/* <div className="aspect-video">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="size-full object-cover dark:opacity-90 dark:brightness-[0.95] dark:invert"
                />
              </div> */}
              <div className="space-y-3 p-6">
                <p className="text-muted-foreground text-xs tracking-widest uppercase">
                  {blog.category}
                </p>
                <h3 className="text-xl font-bold">{blog.title}</h3>
                <p className="text-muted-foreground">{blog.description}</p>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-2 hover:text-inherit hover:underline"
                >
                  Learn More
                  <ArrowRightIcon className="size-4" />
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default BlogSection1;
