import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Terminal,
  Shield,
  Sparkles,
  Clock,
  ArrowUpRight,
  Tag,
  FileText,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'Cybersecurity' | 'Vibe Coding' | 'FDE Engineering' | 'SOC & VAPT';
  date: string;
  readTime: string;
  status: 'Published' | 'Drafting';
  tags: string[];
  content: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'vibe-coding-for-security-engineers',
    title: 'Vibe Coding for Security Engineers: Rapid Tooling Without Compromising Rigor',
    excerpt:
      'How to pair AI-augmented development loops with strict threat modeling, input validation, and deterministic security guardrails.',
    category: 'Vibe Coding',
    date: '2026-11-10',
    readTime: '6 min read',
    status: 'Published',
    tags: ['AI Workflows', 'AppSec', 'Automation'],
    content: [
      'AI-assisted development drastically compresses the time between an operational security idea and a working internal tool—whether that is a log triage parser, a custom recon wrapper, or an automated compliance reporter.',
      'The trap most teams fall into is shipping generated code without adversarial review. Treating AI output as untrusted third-party code—applying strict schema validation, rate limiting, and least-privilege execution—keeps velocity high without introducing new attack surfaces.',
      'In practice, pairing fast iterative prompting with automated static checks and explicit failure modes produces tools that are both rapid to build and resilient in production.',
    ],
  },
  {
    id: 'post-2',
    slug: 'detection-engineering-high-signal-alerts',
    title: 'Detection Engineering: Moving from Noisy SIEM Rules to High-Signal Triage',
    excerpt:
      'Practical patterns for reducing alert fatigue in enterprise SOC environments by correlating identity, endpoint, and network telemetry.',
    category: 'SOC & VAPT',
    date: '2026-10-28',
    readTime: '8 min read',
    status: 'Published',
    tags: ['SOC', 'SIEM', 'Detection'],
    content: [
      'High false-positive rates are the fastest way to burn out a SOC team. Single-event threshold alerts rarely capture real attacker tradecraft and frequently trigger on legitimate administrative activity.',
      'By chaining behavioral indicators—such as anomalous authentication context paired with unusual process lineage or outbound network beacons—detection rules become significantly quieter and far more actionable.',
      'Every rule should ship with a clear triage playbook: what telemetry to inspect first, how to validate benign intent, and exact containment steps when true malicious activity is confirmed.',
    ],
  },
  {
    id: 'post-3',
    slug: 'forward-deployed-security-architecture',
    title: 'Forward Deployed Engineering in Regulated Environments',
    excerpt:
      'Lessons from embedding directly with banking and enterprise teams to bridge complex security requirements and shippable software.',
    category: 'FDE Engineering',
    date: '2026-10-14',
    readTime: '5 min read',
    status: 'Published',
    tags: ['Architecture', 'Enterprise', 'RBAC'],
    content: [
      'Enterprise software rarely fails because of a missing UI polish—it stalls when real-world governance, multi-tenant isolation, and auditability are bolted on as an afterthought.',
      'Working as a Forward Deployed Engineer means sitting close to the operational problem: mapping role boundaries (Platform Admin, Organisation Admin, Employee) upfront and encoding them directly into the data and API layers.',
    ],
  },
  {
    id: 'post-4',
    slug: 'modern-vapt-api-testing-checklist',
    title: 'Modern VAPT Field Notes: Common API Authorization Blind Spots',
    excerpt:
      'A field checklist for catching BOLA/IDOR, broken function-level authorization, and webhook spoofing during web and API assessments.',
    category: 'Cybersecurity',
    date: '2026-09-30',
    readTime: '7 min read',
    status: 'Drafting',
    tags: ['VAPT', 'OWASP API', 'Pentesting'],
    content: [
      'Automated scanners excel at flagging missing headers and known CVEs, but business-logic flaws and broken object-level authorization (BOLA) still require manual adversarial testing.',
      'Full write-up and reproducible lab walkthroughs are currently being finalized for the upcoming VAPT track.',
    ],
  },
];

const CATEGORIES = ['All', 'Cybersecurity', 'Vibe Coding', 'SOC & VAPT', 'FDE Engineering'] as const;

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePostId, setActivePostId] = useState<string>(BLOG_POSTS[0].id);

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const activePost =
    filteredPosts.find((p) => p.id === activePostId) || filteredPosts[0] || BLOG_POSTS[0];

  return (
    <div className="relative min-h-screen text-text-primary">
      {/* Header Section */}
      <section className="relative px-4 sm:px-6 md:px-12 pt-8 pb-12 max-w-7xl mx-auto">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-gradient-to-r from-accent/10 via-cyan-500/10 to-accent/5 blur-3xl pointer-events-none -z-10 rounded-full" />

        <div className="space-y-5 max-w-4xl">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent font-mono text-xs uppercase tracking-widest">
            <Terminal className="w-3.5 h-3.5" />
            <span>SECURITY &amp; ENGINEERING DISPATCHES</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-white/80 font-normal">BLOG.AIAMEEN.ONLINE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-white leading-[1.1]">
            Field Notes,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-300 to-cyan-400">
              Threat Research &amp; Systems.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-text-secondary font-sans leading-relaxed max-w-3xl">
            Technical write-ups on cybersecurity operations, VAPT methodologies, Vibe Coding workflows,
            and Forward Deployed Engineering—written from real production systems.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore Courses</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="https://aiameen.online"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-text-secondary hover:text-text-primary font-mono text-xs transition-all"
            >
              <span>Main Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="px-4 sm:px-6 md:px-12 pb-6 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer border ${
                  active
                    ? 'bg-accent/15 border-accent text-accent font-semibold'
                    : 'bg-bg-secondary/40 border-border-subtle text-text-muted hover:text-text-primary hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split Reader Layout */}
      <section className="px-4 sm:px-6 md:px-12 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Post List */}
          <div className="lg:col-span-5 space-y-3">
            {filteredPosts.map((post) => {
              const isSelected = activePost.id === post.id;
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setActivePostId(post.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#121218] border-accent/60 shadow-[0_0_20px_rgba(200,255,0,0.12)] ring-1 ring-accent/30'
                      : 'bg-bg-secondary/40 border-border-subtle hover:border-white/20 hover:bg-bg-secondary/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-accent font-semibold">
                      {post.category}
                    </span>
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded-full uppercase border ${
                        post.status === 'Published'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>

                  <h2 className="font-sans font-bold text-base text-white leading-snug mb-2">
                    {post.title}
                  </h2>

                  <p className="text-xs text-text-secondary line-clamp-2 mb-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-mono text-text-muted pt-2 border-t border-white/5">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Post Reader */}
          <div className="lg:col-span-7">
            <motion.article
              key={activePost.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-border-subtle bg-[#0D0D12]/90 backdrop-blur-xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/40 text-accent flex items-center justify-center shrink-0">
                    {activePost.category === 'Cybersecurity' || activePost.category === 'SOC & VAPT' ? (
                      <Shield className="w-5 h-5" />
                    ) : (
                      <FileText className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-accent uppercase tracking-widest block">
                      {activePost.category}
                    </span>
                    <span className="text-xs font-mono text-text-muted">
                      {activePost.date} &bull; {activePost.readTime}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activePost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-text-secondary"
                    >
                      <Tag className="w-2.5 h-2.5 text-accent" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-sans font-bold text-white leading-tight">
                {activePost.title}
              </h2>

              <p className="text-sm sm:text-base font-sans text-text-primary/90 leading-relaxed border-l-2 border-accent pl-4">
                {activePost.excerpt}
              </p>

              <div className="space-y-4 text-sm sm:text-base font-sans text-text-secondary leading-relaxed">
                {activePost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-text-muted flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-accent" />
                  Written by Al Ameen N R
                </span>
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:underline"
                >
                  <span>View Related Hands-on Tracks</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </div>
  );
}
