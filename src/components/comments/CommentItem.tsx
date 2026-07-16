"use client";

import { useState, useRef, useEffect } from "react";
import type { Comment } from "@/src/types";
import { formatTimeAgo, getInitials } from "@/src/lib/utils";
import { useLikeComment } from "@/src/hooks/useLikes";
import {
  useUpdateComment,
  useDeleteComment,
} from "@/src/hooks/useComments";
import { ReplyItem } from "@/src/components/replies/ReplyItem";
import { useReplies, useCreateReply } from "@/src/hooks/useReplies";

interface CommentItemProps {
  comment: Comment;
  postId: string;
}

export function CommentItem({ comment, postId }: CommentItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.text);
  const [showReplies, setShowReplies] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  const likeMutation = useLikeComment();
  const updateMutation = useUpdateComment();
  const deleteMutation = useDeleteComment();
  const { data: repliesData } = useReplies(postId, comment.id);
  const createReply = useCreateReply();

  const handleLike = () => {
    likeMutation.mutate({ postId, commentId: comment.id });
  };

  const handleEdit = () => {
    if (!editText.trim()) return;
    updateMutation.mutate(
      { postId, commentId: comment.id, data: { text: editText.trim() } },
      { onSuccess: () => setIsEditing(false) }
    );
  };

  const handleDelete = () => {
    if (confirm("Delete this comment?")) {
      deleteMutation.mutate({ postId, commentId: comment.id });
    }
  };

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    createReply.mutate(
      { postId, commentId: comment.id, data: { text: replyText.trim() } },
      { onSuccess: () => { setReplyText(""); setShowReplies(true); } }
    );
  };

  const replies = repliesData ?? [];

  return (
    <div className="_comment_main py-1">
      <div className="_comment_image">
        <a href="#" className="_comment_image_link">
          {comment.author?.avatar ? (
            <img
              src={comment.author.avatar}
              alt={`${comment.author?.firstName ?? ""} ${comment.author?.lastName ?? ""}`}
              className="_comment_img1"
            />
          ) : (
            <div className="_feed_inner_timeline_post_box_image">
              <div className="_post_img">
                {getInitials(comment.author?.firstName ?? "", comment.author?.lastName ?? "")}
              </div>
            </div>
          )}
        </a>
      </div>
      
      <div className="_comment_area">
        <div className="_comment_details">
          <div className="_comment_details_top">
            <div className="_comment_name">
              <a href="#">
                <h4 className="_comment_name_title">
                  {comment.author?.firstName ?? "Unknown"} {comment.author?.lastName ?? ""}
                </h4>
              </a>
            </div>
            {comment.isOwn && (
              <div className="_comment_dropdown_container" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="_comment_dropdown_btn"
                >
                  <svg width="4" height="17" viewBox="0 0 4 17" fill="none">
                    <circle cx="2" cy="2" r="2" fill="#C4C4C4" />
                    <circle cx="2" cy="8" r="2" fill="#C4C4C4" />
                    <circle cx="2" cy="15" r="2" fill="#C4C4C4" />
                  </svg>
                </button>
                {dropdownOpen && (
                  <div className="_feed_timeline_dropdown show">
                    <ul className="_feed_timeline_dropdown_list">
                      <li className="_feed_timeline_dropdown_item">
                        <button
                          onClick={() => {
                            setIsEditing(true);
                            setDropdownOpen(false);
                          }}
                          className="_feed_timeline_dropdown_link"
                        >
                          <span>
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                              <path stroke="#1890FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M8.25 3H3a1.5 1.5 0 00-1.5 1.5V15A1.5 1.5 0 003 16.5h10.5A1.5 1.5 0 0015 15V9.75" />
                              <path stroke="#1890FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M13.875 1.875a1.591 1.591 0 112.25 2.25L9 11.25 6 12l.75-3 7.125-7.125z" />
                            </svg>
                          </span>
                          Edit Comment
                        </button>
                      </li>
                      <li className="_feed_timeline_dropdown_item">
                        <button
                          onClick={() => {
                            handleDelete();
                            setDropdownOpen(false);
                          }}
                          className="_feed_timeline_dropdown_link"
                        >
                          <span>
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                              <path stroke="#1890FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M2.25 4.5h13.5M6 4.5V3a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0112 3v1.5m2.25 0V15a1.5 1.5 0 01-1.5 1.5h-7.5a1.5 1.5 0 01-1.5-1.5V4.5h10.5zM7.5 8.25v4.5M10.5 8.25v4.5" />
                            </svg>
                          </span>
                          Delete Comment
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {isEditing ? (
            <div>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="_comment_edit_input"
              />
              <div className="_comment_edit_actions">
                <button onClick={handleEdit} className="_comment_edit_save">
                  Save
                </button>
                <button onClick={() => setIsEditing(false)} className="_comment_edit_cancel">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="_comment_status">
                <p className="_comment_status_text">
                  <span>{comment.text}</span>
                </p>
              </div>
              
              {comment.likesCount > 0 && (
                <div className="_total_reactions">
                  <div className="_total_react">
                    <span className="_reaction_like">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                    </span>
                  </div>
                  <span className="_total">{comment.likesCount}</span>
                </div>
              )}
            </>
          )}
        </div>
        
        <div className="_comment_reply">
          <div className="_comment_reply_num">
            <ul className="_comment_reply_list">
              <li>
                <span
                  onClick={handleLike}
                  className={comment.isLiked ? "_liked" : ""}
                  style={{ opacity: likeMutation.isPending ? 0.5 : 1, cursor: "pointer" }}
                >
                  {likeMutation.isPending
                    ? "..."
                    : comment.isLiked
                      ? "Liked"
                      : "Like"}
                </span>
              </li>
              <li>
                <span onClick={() => setShowReplies(!showReplies)} style={{ cursor: "pointer" }}>
                  Reply
                </span>
              </li>
              <li><span>Share</span></li>
              <li><span className="_time_link">{formatTimeAgo(comment.createdAt)}</span></li>
            </ul>
          </div>
        </div>
        
        {showReplies && (
          <>
            {replies.map((reply) => (
              <ReplyItem
                key={reply.id}
                reply={reply}
                postId={postId}
                commentId={comment.id}
              />
            ))}
            
            <div className="_feed_inner_comment_box _comment_reply_form">
              <form className="_feed_inner_comment_box_form" onSubmit={handleReply}>
                <div className="_feed_inner_comment_box_content">
                  <div className="_feed_inner_comment_box_content_image">
                    <img src="/people1.png" alt="" className="_comment_img" />
                  </div>
                  <div className="_feed_inner_comment_box_content_txt">
                    <textarea
                      className="_comment_textarea"
                      placeholder="Write a reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleReply(e);
                        }
                      }}
                    />
                  </div>
                </div>
                <div className="_feed_inner_comment_box_icon">
                  <button
                    type="submit"
                    className="_feed_inner_comment_box_icon_btn"
                    disabled={!replyText.trim() || createReply.isPending}
                    style={{ opacity: !replyText.trim() || createReply.isPending ? 0.5 : 1, cursor: !replyText.trim() || createReply.isPending ? "not-allowed" : "pointer" }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1890FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div> {/* Close _comment_details */}
    </div>
  );
}