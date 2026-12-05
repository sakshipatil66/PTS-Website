import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  MessageCircle,
  Rocket,
  Share2,
  Tag,
  User,
} from "lucide-react";
import { getBlogBySlug, getRelatedPosts, blogPosts } from "@/data/blogData";
import { FaWhatsapp, FaFacebook } from "react-icons/fa";
import { database, ref, push } from "@/lib/firebase";
import { hasMinNameLength, isValidEmail } from "@/lib/validation";
import toast from "react-hot-toast";

interface SubmittedComment {
  id: string;
  name: string;
  comment: string;
  createdAt: string;
}

/**
 * Safely renders markdown-like article blocks as pure React JSX (never raw HTML injection).
 */
function renderArticleContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = (keyPrefix: number) => {
    if (listBuffer.length === 0) return;
    elements.push(
      <ul
        key={`ul-${keyPrefix}`}
        className="my-5 list-inside list-disc space-y-2.5 rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-5 text-base leading-relaxed text-[#475569]"
      >
        {listBuffer.map((item, idx) => (
          <li key={`li-${keyPrefix}-${idx}`}>{item}</li>
        ))}
      </ul>
    );
    listBuffer = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (line.startsWith("- ")) {
      listBuffer.push(line.substring(2));
      return;
    }

    flushList(index);

    if (line.startsWith("**") && line.endsWith("**") && line.length > 4) {
      elements.push(
        <h2
          key={`h2-${index}`}
          className="pts-subsection-title mt-9 mb-3 text-[#07111F]"
        >
          {line.slice(2, -2)}
        </h2>
      );
    } else if (line.length > 0) {
      elements.push(
        <p
          key={`p-${index}`}
          className="mb-5 text-base leading-[1.85] text-[#475569]"
        >
          {line}
        </p>
      );
    }
  });

  flushList(lines.length);
  return elements;
}

const BlogDetail = () => {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);
  const relatedPosts = post ? getRelatedPosts(post.id, post.category) : [];
  const recentPosts = blogPosts
    .filter((item) => item.slug !== slug)
    .slice(0, 5);

  const [copiedLink, setCopiedLink] = useState(false);
  const [commentForm, setCommentForm] = useState({
    name: "",
    email: "",
    comment: "",
  });
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);
  const [submittedComments, setSubmittedComments] = useState<SubmittedComment[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSubmittedComments([]);
    if (!slug) return;
    const controller = new AbortController();
    fetch(`/api/blog/${encodeURIComponent(slug)}/comments`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; comments?: SubmittedComment[] } | null) => {
        if (data?.ok && Array.isArray(data.comments)) {
          setSubmittedComments(data.comments);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [slug]);

  if (!post) {
    return (
      <Layout>
        <div className="bg-obsidian-cinema flex min-h-[78vh] items-center justify-center px-5 pt-28 pb-20 text-white">
          <div className="pts-glass-dark max-w-md overflow-hidden rounded-2xl border border-[#1E3A5F] text-center">
            <div className="pts-hairline-cyan h-[2px] w-full" />
            <div className="p-8">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525]">
                <BookOpen className="h-6 w-6 text-[#35E6FF]" />
              </div>
              <h1 className="pts-page-title mt-5 text-white">
                Article Not Found
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#C7D2DE]">
                The insight article you are looking for may have moved or been archived.
              </p>
              <Link to="/blog" className="pts-btn-cyan mt-6">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Journal</span>
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      toast.success("Article link copied to clipboard.", {
        position: "bottom-center",
      });
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      toast.error("Could not copy URL automatically.", {
        position: "bottom-center",
      });
    }
  };

  const shareHref =
    typeof window !== "undefined" ? window.location.href : `https://www.pawartechnologyservices.com/blog/${post.slug}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareHref}`)}`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareHref)}`;

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingComment) return;

    const name = commentForm.name.trim();
    const email = commentForm.email.trim();
    const comment = commentForm.comment.trim();

    if (!hasMinNameLength(name, 2)) {
      const msg = "Please enter your name (at least 2 characters).";
      setCommentError(msg);
      toast.error(msg, { position: "bottom-center" });
      return;
    }
    if (!isValidEmail(email)) {
      const msg = "Please enter a valid email address.";
      setCommentError(msg);
      toast.error(msg, { position: "bottom-center" });
      return;
    }
    if (comment.length < 2) {
      const msg = "Please write a comment (at least 2 characters).";
      setCommentError(msg);
      toast.error(msg, { position: "bottom-center" });
      return;
    }

    setCommentError(null);
    setSubmittingComment(true);
    const createdAt = new Date().toISOString();

    try {
      const response = await fetch(
        `/api/blog/${encodeURIComponent(post.slug)}/comments`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, comment }),
        }
      );
      const data: {
        ok?: boolean;
        comment?: SubmittedComment;
        error?: string;
      } = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok || !data.comment) {
        const msg =
          data.error || "Unable to post comment right now. Please try again.";
        setCommentError(msg);
        toast.error(msg, { position: "bottom-center" });
        return;
      }

      if (database) {
        void push(ref(database, `blog_comments/${post.slug}`), {
          name,
          email,
          comment,
          createdAt,
        }).catch(() => {});
      }

      setSubmittedComments((prev) => [data.comment!, ...prev]);
      setCommentForm({ name: "", email: "", comment: "" });
      toast.success("Thank you — your comment has been shared.", {
        position: "bottom-center",
      });
    } catch {
      toast.error("Unable to post comment right now. Please try again.", {
        position: "bottom-center",
      });
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <Layout>
      <SeoHead
        title={post.metaTitle}
        description={post.metaDescription}
        path={`/blog/${post.slug}`}
      />

      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow={post.category}
          title={post.title}
          description={post.excerpt}
          image={post.image}
          imageAlt={post.title}
          imageFit="contain"
          variant="split"
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.category },
          ]}
          actions={
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#C7D2DE]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#35E6FF]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#35E6FF]" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5 text-white">
                <User className="h-3.5 w-3.5 text-[#35E6FF]" />
                {post.author}
              </span>
            </div>
          }
        />

        {/* Editorial Body + Sidebar — Ivory Editorial */}
        <section className="pts-section bg-ivory-editorial relative">
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="01"
              label="Editorial Article"
              theme="light"
              rightLabel={post.category}
            />

            <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
              {/* Sidebar */}
              <aside className="order-2 lg:order-1">
                <div className="space-y-6 lg:sticky lg:top-28">
                  <RevealBlock direction="left">
                    <div className="bg-obsidian-cinema relative overflow-hidden rounded-2xl border border-[#1E3A5F] text-white">
                      <AmbientCyanField />
                      <div className="pts-hairline-cyan relative z-10 h-[2px] w-full" />
                      <div className="relative z-10 p-6">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#14283D] bg-[#0B1930]">
                        <Rocket className="h-4 w-4 text-[#35E6FF]" />
                      </span>
                      <h2 className="pts-card-title mt-4 text-white">
                        About Pawar Technology Services
                      </h2>
                      <p className="mt-2.5 text-xs leading-6 text-[#C7D2DE]">
                        PTS partners with ambitious organizations to turn strategic
                        ideas into resilient web platforms, enterprise software, and
                        measurable brand growth.
                      </p>
                      <Link
                        to="/about"
                        className="group mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#35E6FF] hover:text-white"
                      >
                        <span>Explore PTS</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                  </RevealBlock>

                  <div className="rounded-2xl border border-[#D5DEE8] bg-white p-6">
                    <div className="mb-4 flex items-center gap-2 border-b border-[#E6ECF3] pb-3">
                      <BookOpen className="h-4 w-4 text-[#0077B6]" />
                      <h2 className="pts-card-title text-[#07111F]">
                        Recent Articles
                      </h2>
                    </div>

                    <div className="divide-y divide-[#E6ECF3]">
                      {recentPosts.map((recentPost) => (
                        <Link
                          key={recentPost.id}
                          to={`/blog/${recentPost.slug}`}
                          className="group flex gap-3 py-3 first:pt-0 last:pb-0"
                        >
                          <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#D5DEE8] bg-[#071525]">
                            <img
                              src={recentPost.image}
                              alt={recentPost.title}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="pts-img-crisp h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="line-clamp-2 text-xs font-semibold leading-snug text-[#07111F] transition-colors group-hover:text-[#0077B6]">
                              {recentPost.title}
                            </p>
                            <p className="mt-1 font-mono text-xs text-[#64748B]">
                              {recentPost.category} · {recentPost.date}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#D5DEE8] bg-white p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <Tag className="h-4 w-4 text-[#0077B6]" />
                      <h2 className="pts-card-title text-[#07111F]">
                        Topics Covered
                      </h2>
                    </div>
                    <p className="text-xs leading-6 text-[#475569]">
                      {post.tags.join(" · ")}
                    </p>
                  </div>
                </div>
              </aside>

              {/* Main Article + Related + Comment */}
              <div className="order-1 min-w-0 space-y-8 lg:order-2">
                <RevealBlock>
                  <SpotlightFrame
                    theme="light"
                    className="rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_36px_rgba(7,21,37,0.05)]"
                  >
                    <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                    <article className="p-6 sm:p-10">
                      <div className="pts-prose mx-auto max-w-3xl">
                        {renderArticleContent(post.content)}

                      <div className="mt-10 flex flex-col gap-5 border-t border-[#E6ECF3] pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                            Article Topics
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#475569]">
                            {post.tags.map((t) => `#${t}`).join(" · ")}
                          </p>
                        </div>

                        <div>
                          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B] sm:text-right">
                            Share Article
                          </p>
                          <div className="mt-2 flex gap-2">
                            <a
                              href={whatsappShareUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="grid h-11 w-11 place-items-center rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] text-[#07111F] transition-colors hover:border-[#0077B6] hover:text-[#0077B6]"
                              aria-label="Share on WhatsApp"
                            >
                              <FaWhatsapp className="h-4 w-4" />
                            </a>
                            <a
                              href={facebookShareUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="grid h-11 w-11 place-items-center rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] text-[#07111F] transition-colors hover:border-[#0077B6] hover:text-[#0077B6]"
                              aria-label="Share on Facebook"
                            >
                              <FaFacebook className="h-4 w-4" />
                            </a>
                            <button
                              type="button"
                              onClick={copyShareUrl}
                              className="grid h-11 w-11 place-items-center rounded-lg border border-[#D5DEE8] bg-[#FAFBFD] text-[#07111F] transition-colors hover:border-[#0077B6] hover:text-[#0077B6]"
                              aria-label="Copy link"
                            >
                              {copiedLink ? (
                                <Check className="h-4 w-4 text-emerald-600" />
                              ) : (
                                <Share2 className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                  </SpotlightFrame>
                </RevealBlock>

                {relatedPosts.length > 0 && (
                  <section>
                    <div className="mb-4 flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0077B6]">
                          Continue Reading
                        </p>
                        <h2 className="pts-subsection-title mt-1 text-[#07111F]">
                          Related Perspectives
                        </h2>
                      </div>
                      <Link
                        to="/blog"
                        className="pts-link-underline inline-flex items-center gap-1.5 text-xs font-semibold text-[#0077B6]"
                      >
                        <span>View all articles</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {relatedPosts.slice(0, 2).map((related) => (
                        <Link
                          key={related.id}
                          to={`/blog/${related.slug}`}
                          className="group overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white transition-colors hover:border-[#0077B6]"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6ECF3] bg-[#071525]">
                            <img
                              src={related.image}
                              alt={related.title}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="pts-img-crisp h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="p-5">
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                              {related.category}
                            </p>
                            <h3 className="pts-card-title mt-1.5 line-clamp-2 text-[#07111F] group-hover:text-[#0077B6]">
                              {related.title}
                            </h3>
                            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0077B6]">
                              <span>Read article</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {/* Discussion Section */}
                <section className="rounded-2xl border border-[#D5DEE8] bg-white p-6 sm:p-8">
                  <SectionIndexRail
                    chapter="02"
                    label="Reader Discussion"
                    theme="light"
                    rightLabel="Join the Thread"
                  />
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                        Reader Notes
                      </p>
                      <h3 className="pts-subsection-title mt-1 text-[#07111F]">
                        Leave a Comment
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">
                        Share your feedback or question regarding this perspective.
                      </p>
                    </div>
                  </div>

                  {submittedComments.length > 0 && (
                    <div className="mt-6 space-y-3 border-t border-[#E6ECF3] pt-5">
                      {submittedComments.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-4"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#07111F]">
                              {item.name}
                            </span>
                            <span className="font-mono text-xs text-[#64748B]">
                              {Number.isNaN(Date.parse(item.createdAt))
                                ? item.createdAt
                                : new Date(item.createdAt).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-[#475569]">
                            {item.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <form onSubmit={handleCommentSubmit} noValidate className="mt-6 space-y-4">
                    {commentError && (
                      <p
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700"
                      >
                        {commentError}
                      </p>
                    )}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                        >
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={commentForm.name}
                          onChange={(e) =>
                            setCommentForm({ ...commentForm, name: e.target.value })
                          }
                          className="pts-input-light"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={commentForm.email}
                          onChange={(e) =>
                            setCommentForm({ ...commentForm, email: e.target.value })
                          }
                          className="pts-input-light"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="comment"
                        className="mb-1.5 block text-xs font-semibold text-[#07111F]"
                      >
                        Comment *
                      </label>
                      <textarea
                        id="comment"
                        rows={4}
                        required
                        value={commentForm.comment}
                        onChange={(e) =>
                          setCommentForm({ ...commentForm, comment: e.target.value })
                        }
                        className="w-full resize-none rounded-lg border border-[#D5DEE8] bg-white px-3.5 py-3 text-sm text-[#07111F] outline-none transition placeholder:text-[#475569]/75 focus:border-[#0077B6]"
                        placeholder="Write your thoughts or question..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submittingComment}
                      className="pts-btn-cyan disabled:opacity-50"
                    >
                      <span>
                        {submittingComment ? "Posting..." : "Post Comment"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </section>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default BlogDetail;