"use client";
import Avatar from "./Avatar";
import { excerpt } from "@/lib/excerpt";
import { KIND_LABEL, type FeedPost } from "@/lib/supabase";

type Props = { post: FeedPost; index: number; isNew?: boolean; onOpen: (p: FeedPost) => void };

export default function Cloud({ post, index, isNew, onOpen }: Props) {
  const name = post.is_anonymous ? "Anónimo" : post.author_name;
  return (
    <div className={`cloud-wrap${isNew ? " new" : ""}`} style={isNew ? undefined : { animationDelay: `${(index % 5) * -1.3}s` }}>
      <button className="cloud" onClick={() => onOpen(post)} aria-label={`Leer completo: ${excerpt(post.content, post.highlight)}`}>
        <span className="cloud-text">“{excerpt(post.content, post.highlight)}”</span>
        <span className="cloud-meta">
          <Avatar name={post.is_anonymous ? null : name} url={post.author_avatar} size={26} />
          <span className="cloud-name">{name}</span>
          <span className="cloud-kind">· {KIND_LABEL[post.kind]}</span>
        </span>
      </button>
    </div>
  );
}
