"use client";

import { useState } from "react";
import { useComments } from "@/src/hooks/useComments";
import { CommentItem } from "./CommentItem";

interface CommentSectionProps {
  postId: string;
}

const INITIAL_VISIBLE = 4;

export function CommentSection({ postId }: CommentSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { data, isLoading } = useComments(postId);

  const comments = data ?? [];

  const visibleComments = showAll ? comments : comments.slice(-INITIAL_VISIBLE);

  return (
    <div className="_timline_comment_main">
      {isLoading && (
        <p className="_previous_comment_txt" style={{ marginBottom: 16 }}>
          Loading comments...
        </p>
      )}

      {!isLoading && comments.length > INITIAL_VISIBLE && (
        <div className="_previous_comment">
          <button
            type="button"
            className="_previous_comment_txt"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll
              ? "Show fewer comments"
              : `View ${comments.length - INITIAL_VISIBLE} previous comments`}
          </button>
        </div>
      )}

      {visibleComments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} postId={postId} />
      ))}
    </div>
  );
}
