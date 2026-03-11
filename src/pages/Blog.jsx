import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Clock, User, Tag, Search, X, Calendar, Share2 } from 'lucide-react'

const categories = ['All', 'Web Development', 'Mobile', 'Cloud', 'AI', 'DevOps', 'Cybersecurity']

const blogPosts = [
    {
        id: 1,
        title: 'React 19: What\'s New and Why It Matters',
        excerpt: 'Explore the latest features in React 19, including the new compiler, server components improvements, and enhanced hooks.',
        content: `React 19 brings significant improvements to the React ecosystem, making it easier than ever to build performant web applications.

## Key Features

### The React Compiler
The biggest change in React 19 is the new compiler, previously known as React Forget. This compiler automatically optimizes your components, eliminating the need for manual memoization with useMemo and useCallback in most cases.

### Server Components Improvements
Server Components are now stable and production-ready. They allow you to render components on the server, reducing bundle size and improving initial load times.

### New Hooks
- **useFormStatus**: Get the status of form submissions
- **useOptimistic**: Handle optimistic UI updates
- **use()**: Read resources in render (like promises)

## Migration Guide

Upgrading to React 19 is straightforward for most applications:

1. Update your dependencies
2. Run the migration codemod
3. Test your application thoroughly

## Conclusion

React 19 is a significant release that simplifies development while improving performance. The automatic optimization from the compiler alone makes the upgrade worthwhile.`,
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
        author: 'John Smith',
        date: 'Dec 5, 2024',
        readTime: '8 min read',
        tags: ['React', 'JavaScript', 'Frontend']
    },
    {
        id: 2,
        title: 'Building Scalable APIs with Node.js and Express',
        excerpt: 'Learn best practices for building production-ready APIs including authentication, error handling, and performance optimization.',
        content: `Building scalable APIs requires careful planning and adherence to best practices. This guide covers everything you need to know.

## Project Structure

A well-organized project structure is crucial:

\`\`\`
src/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
└── utils/
\`\`\`

## Authentication

Implement JWT-based authentication:
- Use access tokens with short expiry
- Implement refresh token rotation
- Store tokens securely

## Error Handling

Create a centralized error handler:
- Custom error classes
- Consistent error response format
- Proper HTTP status codes

## Performance Tips

1. Use connection pooling for databases
2. Implement caching with Redis
3. Use compression middleware
4. Enable rate limiting

## Conclusion

Following these best practices will help you build APIs that can scale with your business needs.`,
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=80',
        author: 'Sarah Johnson',
        date: 'Dec 3, 2024',
        readTime: '10 min read',
        tags: ['Node.js', 'API', 'Backend']
    },
    {
        id: 3,
        title: 'AWS vs Azure vs GCP: Choosing the Right Cloud Provider',
        excerpt: 'A comprehensive comparison of the three major cloud platforms to help you make the right decision for your business.',
        content: `Choosing the right cloud provider is a critical decision. Let's compare the three major players.

## AWS (Amazon Web Services)

**Strengths:**
- Largest market share and ecosystem
- Most comprehensive service offerings
- Strong enterprise adoption

**Best For:** Companies needing the widest range of services

## Microsoft Azure

**Strengths:**
- Excellent integration with Microsoft products
- Strong hybrid cloud capabilities
- Enterprise-friendly

**Best For:** Organizations already using Microsoft tools

## Google Cloud Platform

**Strengths:**
- Superior data analytics and ML capabilities
- Competitive pricing
- Strong Kubernetes support

**Best For:** Data-intensive and ML workloads

## Comparison Table

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| Compute | EC2 | VMs | Compute Engine |
| Storage | S3 | Blob | Cloud Storage |
| Database | RDS | SQL DB | Cloud SQL |

## Conclusion

The best choice depends on your specific needs, existing infrastructure, and team expertise.`,
        category: 'Cloud',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
        author: 'Mike Chen',
        date: 'Dec 1, 2024',
        readTime: '12 min read',
        tags: ['AWS', 'Azure', 'GCP', 'Cloud']
    },
    {
        id: 4,
        title: 'Getting Started with Flutter: Cross-Platform App Development',
        excerpt: 'A beginner\'s guide to building beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.',
        content: `Flutter is Google's UI toolkit for building natively compiled applications from a single codebase.

## Why Flutter?

- **Single Codebase**: Write once, run on iOS, Android, web, and desktop
- **Hot Reload**: See changes instantly during development
- **Beautiful UI**: Customizable widgets for any design

## Getting Started

Install Flutter and create your first app:

\`\`\`bash
flutter create my_app
cd my_app
flutter run
\`\`\`

## Key Concepts

### Widgets
Everything in Flutter is a widget. There are two types:
- StatelessWidget: For static UI
- StatefulWidget: For dynamic UI

### State Management
Popular options include:
- Provider
- Riverpod
- BLoC

## Building Your First App

Start with a simple counter app to understand the basics, then progress to more complex applications.

## Conclusion

Flutter is an excellent choice for cross-platform development, offering great performance and developer experience.`,
        category: 'Mobile',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
        author: 'Emily Davis',
        date: 'Nov 28, 2024',
        readTime: '9 min read',
        tags: ['Flutter', 'Dart', 'Mobile']
    },
    {
        id: 5,
        title: 'Implementing ChatGPT in Your Business Applications',
        excerpt: 'Practical guide to integrating OpenAI\'s GPT models into your products for customer service, content generation, and more.',
        content: `Integrating AI into your applications can transform user experiences and automate workflows.

## Use Cases

1. **Customer Support**: Automated responses and ticket routing
2. **Content Generation**: Blog posts, product descriptions
3. **Code Assistance**: Help developers write and debug code
4. **Data Analysis**: Extract insights from unstructured data

## Getting Started with OpenAI API

\`\`\`javascript
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [{ role: "user", content: "Hello!" }]
});
\`\`\`

## Best Practices

- **Prompt Engineering**: Craft clear, specific prompts
- **Rate Limiting**: Implement proper throttling
- **Error Handling**: Handle API failures gracefully
- **Cost Management**: Monitor token usage

## Security Considerations

- Never expose API keys in client-side code
- Validate and sanitize user inputs
- Implement content moderation

## Conclusion

AI integration is now accessible to businesses of all sizes. Start small, measure results, and scale based on impact.`,
        category: 'AI',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
        author: 'Alex Turner',
        date: 'Nov 25, 2024',
        readTime: '11 min read',
        tags: ['AI', 'ChatGPT', 'OpenAI']
    },
    {
        id: 6,
        title: 'Docker & Kubernetes: Container Orchestration Explained',
        excerpt: 'Master containerization and learn how to deploy, scale, and manage containerized applications using Kubernetes.',
        content: `Containers have revolutionized how we deploy and manage applications. Let's dive into Docker and Kubernetes.

## Docker Basics

Docker packages applications into containers:

\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

## Why Kubernetes?

Kubernetes (K8s) orchestrates containers at scale:
- **Auto-scaling**: Scale based on demand
- **Self-healing**: Restart failed containers
- **Load balancing**: Distribute traffic
- **Rolling updates**: Zero-downtime deployments

## Key Kubernetes Concepts

- **Pods**: Smallest deployable units
- **Services**: Network abstraction
- **Deployments**: Manage replica sets
- **ConfigMaps/Secrets**: Configuration management

## Getting Started

Use minikube for local development:

\`\`\`bash
minikube start
kubectl apply -f deployment.yaml
\`\`\`

## Conclusion

Container orchestration is essential for modern cloud-native applications. Start with Docker, then progress to Kubernetes.`,
        category: 'DevOps',
        image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=800&q=80',
        author: 'David Kim',
        date: 'Nov 22, 2024',
        readTime: '14 min read',
        tags: ['Docker', 'Kubernetes', 'DevOps']
    },
    {
        id: 7,
        title: 'Next.js 14: Building Modern Web Applications',
        excerpt: 'Dive into Next.js 14 features including App Router, Server Actions, and improved performance for production apps.',
        content: `Next.js 14 continues to push the boundaries of React development with powerful new features.

## App Router

The App Router is now the recommended approach:
- File-based routing with app/ directory
- Layouts and nested layouts
- Loading and error states
- Parallel routes

## Server Actions

Handle form submissions without API routes:

\`\`\`javascript
async function submitForm(formData) {
  'use server'
  const name = formData.get('name')
  await saveToDatabase(name)
}
\`\`\`

## Performance Improvements

- Turbopack for faster builds
- Improved caching strategies
- Optimized image loading

## Best Practices

1. Use Server Components by default
2. Opt into Client Components only when needed
3. Implement proper error boundaries
4. Use Suspense for loading states

## Conclusion

Next.js 14 provides everything you need to build production-ready React applications with excellent developer experience.`,
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
        author: 'Rachel Green',
        date: 'Nov 18, 2024',
        readTime: '10 min read',
        tags: ['Next.js', 'React', 'Full-Stack']
    },
    {
        id: 8,
        title: 'Securing Your Web Applications: Best Practices 2024',
        excerpt: 'Essential security practices every developer should implement including OWASP Top 10, authentication, and encryption.',
        content: `Web security is crucial in today's threat landscape. Here's what every developer needs to know.

## OWASP Top 10

The most critical security risks:
1. Broken Access Control
2. Cryptographic Failures
3. Injection
4. Security Misconfiguration
5. Vulnerable Components

## Authentication Best Practices

- Use strong password hashing (bcrypt, Argon2)
- Implement MFA (Multi-Factor Authentication)
- Use secure session management
- Implement proper logout functionality

## Common Vulnerabilities

### XSS (Cross-Site Scripting)
Always sanitize user input and use CSP headers.

### SQL Injection
Use parameterized queries or ORMs.

### CSRF
Implement anti-CSRF tokens for state-changing operations.

## Security Headers

Essential headers to implement:
- Content-Security-Policy
- X-Content-Type-Options
- X-Frame-Options
- Strict-Transport-Security

## Conclusion

Security is not optional. Make it a priority from the start of your development process.`,
        category: 'Cybersecurity',
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80',
        author: 'James Wilson',
        date: 'Nov 15, 2024',
        readTime: '13 min read',
        tags: ['Security', 'OWASP', 'Web']
    },
    {
        id: 9,
        title: 'Machine Learning with Python: A Practical Guide',
        excerpt: 'From data preprocessing to model deployment—learn the complete ML workflow using Python, scikit-learn, and TensorFlow.',
        content: `Machine Learning is transforming industries. Here's how to get started with Python.

## ML Workflow

1. Data Collection
2. Data Preprocessing
3. Feature Engineering
4. Model Training
5. Evaluation
6. Deployment

## Essential Libraries

\`\`\`python
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
\`\`\`

## Building Your First Model

\`\`\`python
# Load data
X_train, X_test, y_train, y_test = train_test_split(X, y)

# Train model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Evaluate
accuracy = model.score(X_test, y_test)
\`\`\`

## Deep Learning with TensorFlow

For complex problems, use neural networks:
- Image classification with CNNs
- Text processing with Transformers
- Time series with LSTMs

## Model Deployment

Options for serving models:
- Flask/FastAPI APIs
- TensorFlow Serving
- AWS SageMaker

## Conclusion

Start with simple models, understand the fundamentals, then progress to more complex architectures.`,
        category: 'AI',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80',
        author: 'Lisa Wang',
        date: 'Nov 12, 2024',
        readTime: '15 min read',
        tags: ['Python', 'ML', 'TensorFlow']
    },
]

export default function Blog() {
    const [searchParams] = useSearchParams()
    const [search, setSearch] = useState('')
    const [activeCategory, setActiveCategory] = useState('All')
    const [selectedPost, setSelectedPost] = useState(null)

    useEffect(() => {
        window.scrollTo(0, 0)
        const cat = searchParams.get('category')
        if (cat) {
            const categoryMap = { web: 'Web Development', mobile: 'Mobile', cloud: 'Cloud', ai: 'AI', devops: 'DevOps' }
            setActiveCategory(categoryMap[cat] || 'All')
        }
    }, [searchParams])

    // Close modal on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') setSelectedPost(null)
        }
        window.addEventListener('keydown', handleEscape)
        return () => window.removeEventListener('keydown', handleEscape)
    }, [])

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (selectedPost) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => { document.body.style.overflow = 'unset' }
    }, [selectedPost])

    const filtered = blogPosts.filter(post => {
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory
        const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
        return matchesCategory && matchesSearch
    })

    const featuredPost = blogPosts[0]

    return (
        <div className="pt-[132px]">
            {/* Modal */}
            {selectedPost && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                        onClick={() => setSelectedPost(null)}
                    />

                    {/* Modal Content */}
                    <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden animate-slide-up">
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedPost(null)}
                            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
                        >
                            <X className="w-5 h-5 text-gray-700" />
                        </button>

                        {/* Header Image */}
                        <div className="relative h-64">
                            <img
                                src={selectedPost.image}
                                alt={selectedPost.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-4 left-6 right-6">
                                <span className="inline-block px-3 py-1 bg-primary-500 text-white text-xs font-medium rounded-full mb-2">
                                    {selectedPost.category}
                                </span>
                                <h2 className="text-2xl font-bold text-white">{selectedPost.title}</h2>
                            </div>
                        </div>

                        {/* Meta Info */}
                        <div className="px-6 py-4 border-b flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                                <User className="w-4 h-4" /> {selectedPost.author}
                            </span>
                            <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" /> {selectedPost.date}
                            </span>
                            <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" /> {selectedPost.readTime}
                            </span>
                        </div>

                        {/* Content */}
                        <div className="px-6 py-6 overflow-y-auto max-h-[calc(90vh-350px)]">
                            <div className="prose prose-lg max-w-none">
                                {selectedPost.content.split('\n\n').map((paragraph, index) => {
                                    if (paragraph.startsWith('## ')) {
                                        return <h2 key={index} className="text-xl font-bold text-navy-900 mt-6 mb-3">{paragraph.replace('## ', '')}</h2>
                                    } else if (paragraph.startsWith('### ')) {
                                        return <h3 key={index} className="text-lg font-semibold text-navy-900 mt-4 mb-2">{paragraph.replace('### ', '')}</h3>
                                    } else if (paragraph.startsWith('```')) {
                                        const code = paragraph.replace(/```\w*\n?/g, '')
                                        return <pre key={index} className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm my-4"><code>{code}</code></pre>
                                    } else if (paragraph.startsWith('- ') || paragraph.startsWith('1. ')) {
                                        const items = paragraph.split('\n')
                                        return (
                                            <ul key={index} className="list-disc list-inside space-y-1 my-4 text-gray-600">
                                                {items.map((item, i) => <li key={i}>{item.replace(/^[-\d.]\s*/, '')}</li>)}
                                            </ul>
                                        )
                                    } else if (paragraph.includes('|')) {
                                        return <div key={index} className="bg-gray-50 p-4 rounded-lg my-4 text-sm text-gray-600 overflow-x-auto"><pre>{paragraph}</pre></div>
                                    } else if (paragraph.startsWith('**')) {
                                        return <p key={index} className="font-semibold text-navy-900 my-2">{paragraph.replace(/\*\*/g, '')}</p>
                                    } else {
                                        return <p key={index} className="text-gray-600 leading-relaxed mb-4">{paragraph}</p>
                                    }
                                })}
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t">
                                {selectedPost.tags.map((tag, i) => (
                                    <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Hero */}
            <section className="relative py-16 bg-navy-900">
                <div className="container relative">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="inline-block text-primary-400 font-semibold text-sm uppercase tracking-wider mb-4">Tech Blog</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Insights & Tutorials</h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Stay updated with the latest in web development, mobile apps, cloud computing, AI, and more.
                        </p>
                        <div className="max-w-md mx-auto relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search articles..."
                                className="w-full pl-12 pr-4 py-3 rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="bg-gray-50 py-4 border-b sticky top-[132px] z-20">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === cat
                                        ? 'bg-primary-500 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            {activeCategory === 'All' && !search && (
                <section className="section">
                    <div className="container">
                        <div
                            className="grid lg:grid-cols-2 gap-8 items-center cursor-pointer group"
                            onClick={() => setSelectedPost(featuredPost)}
                        >
                            <img
                                src={featuredPost.image}
                                alt={featuredPost.title}
                                className="rounded-2xl shadow-xl w-full h-80 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                            />
                            <div>
                                <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
                                    Featured
                                </span>
                                <h2 className="text-3xl font-bold text-navy-900 mb-4 group-hover:text-primary-500 transition-colors">{featuredPost.title}</h2>
                                <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                    <span className="flex items-center gap-1"><User className="w-4 h-4" /> {featuredPost.author}</span>
                                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {featuredPost.readTime}</span>
                                </div>
                                <span className="btn btn-primary">
                                    Read Article <ArrowRight className="w-4 h-4" />
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Blog Grid */}
            <section className="section section-alt">
                <div className="container">
                    <div className="flex justify-between items-center mb-8">
                        <p className="text-gray-600">{filtered.length} articles found</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filtered.map((post) => (
                            <article
                                key={post.id}
                                className="card overflow-hidden group cursor-pointer"
                                onClick={() => setSelectedPost(post)}
                            >
                                <div className="overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="px-2 py-1 bg-primary-100 text-primary-600 text-xs font-medium rounded">
                                            {post.category}
                                        </span>
                                        <span className="text-gray-400 text-xs">{post.date}</span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-navy-900 mb-2 group-hover:text-primary-500 transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <User className="w-4 h-4" />
                                            <span>{post.author}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-sm text-gray-500">
                                            <Clock className="w-4 h-4" />
                                            <span>{post.readTime}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {post.tags.slice(0, 3).map((tag, i) => (
                                            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
                        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                            Subscribe to our newsletter for the latest tech insights, tutorials, and industry updates.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white outline-none"
                            />
                            <button className="btn bg-white text-primary-500 hover:bg-gray-100">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
