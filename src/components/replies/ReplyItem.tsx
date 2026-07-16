"use client";

import { useState, useRef, useEffect } from "react";
import type { Reply } from "@/src/types";
import { formatTimeAgo, getInitials } from "@/src/lib/utils";
import { useLikeReply } from "@/src/hooks/useLikes";
import {
  useUpdateReply,
  useDeleteReply,
} from "@/src/hooks/useReplies";

interface ReplyItemProps {
  reply: Reply;
  postId: string;
  commentId: string;
}

export function ReplyItem({ reply, postId, commentId }: ReplyItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(reply.text);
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
  const likeMutation = useLikeReply();
  const updateMutation = useUpdateReply();
  const deleteMutation = useDeleteReply();

  const handleLike = () => {
    likeMutation.mutate({ postId, commentId, replyId: reply.id });
  };

  const handleEdit = () => {
    if (!editText.trim()) return;
    updateMutation.mutate(
      {
        postId,
        commentId,
        replyId: reply.id,
        data: { text: editText.trim() },
      },
      { onSuccess: () => setIsEditing(false) }
    );
  };

  const handleDelete = () => {
    if (confirm("Delete this reply?")) {
      deleteMutation.mutate({ postId, commentId, replyId: reply.id });
    }
  };

  return (
    <div className="_comment_main _reply_main">
      <div className="_comment_image">
        {reply.author?.avatar ? (
          <a href="#" className="_comment_image_link">
            <img
              src={reply.author.avatar}
              alt={`${reply.author?.firstName ?? ""} ${reply.author?.lastName ?? ""}`}
              className="_comment_img1"
            />
          </a>
        ) : (
          <div className="_feed_inner_timeline_post_box_image">
          <div className="_post_img">
            {getInitials(reply.author?.firstName ?? "", reply.author?.lastName ?? "")}
          </div>
          </div>
        )}
      </div>
      <div className="_comment_area">
        <div className="_comment_details">
          <div className="_comment_details_top">
            <div className="_comment_name">
              <a href="#">
                <h4 className="_comment_name_title">
                  {reply.author?.firstName ?? "Unknown"} {reply.author?.lastName ?? ""}
                </h4>
              </a>
            </div>
            {reply.isOwn && (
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
                          Edit Reply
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
                          Delete Reply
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
                <p className="_comment_status_text"><span>{reply.text}</span></p>
              </div>
              {reply.likesCount > 0 && (
                <div className="_total_reactions">
                  <div className="_total_react">
                    <span className="_reaction_like">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                      </svg>
                    </span>
                    <span className="_reaction_heart">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </span>
                  </div>
                  <span className="_total">{reply.likesCount}</span>
                </div>
              )}
            </>
          )}

          <div className="_comment_reply">
            <div className="_comment_reply_num">
              <ul className="_comment_reply_list">
                <li>
                  <span
                    onClick={handleLike}
                    className={reply.isLiked ? "_liked" : ""}
                    style={{ opacity: likeMutation.isPending ? 0.5 : 1 }}
                  >
                    {likeMutation.isPending
                      ? "..."
                      : reply.isLiked
                        ? "Liked."
                        : "Like."}
                  </span>
                </li>
                <li><span className="_time_link">{formatTimeAgo(reply.createdAt)}</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
