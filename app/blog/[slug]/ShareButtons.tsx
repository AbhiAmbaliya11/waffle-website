"use client";

import { useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { Check, Link2 } from "lucide-react";

interface ShareButtonsProps {
  slug: string;
  title: string;
}

export default function ShareButtons({ slug, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://www.wafflecastle.in/blog/${slug}`;

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="article-share-links">
      <span>Share this article:</span>
      <a
        className="share-btn"
        title="Share on Facebook"
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebookF size={16} />
      </a>
      <a
        className="share-btn"
        title="Share on X"
        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaXTwitter size={16} />
      </a>
      <a
        className="share-btn"
        title="Share on Instagram"
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaInstagram size={16} />
      </a>
      <a
        className="share-btn"
        title="Share on LinkedIn"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedinIn size={16} />
      </a>
      <button
        className="share-btn"
        title={copied ? "Copied!" : "Copy Link"}
        type="button"
        onClick={handleCopyLink}
        style={copied ? { borderColor: "var(--gold)", color: "var(--gold)" } : {}}
      >
        {copied ? <Check size={16} /> : <Link2 size={16} />}
      </button>
    </div>
  );
}
