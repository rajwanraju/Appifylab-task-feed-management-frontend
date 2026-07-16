"use client";

import { useState, useRef, useEffect } from "react";
import type { Post } from "@/src/types";
import { formatTimeAgo, getInitials } from "@/src/lib/utils";
import { useLikePost } from "@/src/hooks/useLikes";
import { useUpdatePost, useDeletePost } from "@/src/hooks/usePosts";
import { useCreateComment } from "@/src/hooks/useComments";
import { CommentSection } from "@/src/components/comments/CommentSection";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(post.text);
  const [newComment, setNewComment] = useState("");
  const [visibilityOpen, setVisibilityOpen] = useState(false);
  const visibilityRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const likeMutation = useLikePost();
  const updateMutation = useUpdatePost();
  const deleteMutation = useDeletePost();
  const createComment = useCreateComment();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target)
      ) {
        setDropdownOpen(false);
        setVisibilityOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLike = () => {
    likeMutation.mutate(post.id);
  };

  const handleEdit = () => {
    if (!editText.trim()) return;
    updateMutation.mutate(
      { id: post.id, data: { text: editText.trim() } },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this post?")) {
      deleteMutation.mutate(post.id);
    }
    setDropdownOpen(false);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    createComment.mutate(
      { postId: post.id, data: { text: newComment.trim() } },
      { onSuccess: () => setNewComment("") },
    );
  };

  return (
    <div className="_feed_inner_timeline_post_area _b_radious6 _padd_b24 _padd_t24 _mar_b16">
      <div className="_feed_inner_timeline_content _padd_r24 _padd_l24">
        <div className="_feed_inner_timeline_post_top">
          <div className="_feed_inner_timeline_post_box">
            <div className="_feed_inner_timeline_post_box_image">
              {post.author?.avatar ? (
                <img
                  src={post.author.avatar}
                  alt={`${post.author?.firstName ?? ""} ${post.author?.lastName ?? ""}`}
                  className="_post_img"
                />
              ) : (
                <div className="_post_img flex items-center justify-center bg-blue-600 text-white text-sm font-bold">
                  {getInitials(
                    post.author?.firstName ?? "",
                    post.author?.lastName ?? "",
                  )}
                </div>
              )}
            </div>
            <div className="_feed_inner_timeline_post_box_txt">
              <h4 className="_feed_inner_timeline_post_box_title">
                {post.author?.firstName ?? "Unknown"}{" "}
                {post.author?.lastName ?? ""}
              </h4>
              <p className="_feed_inner_timeline_post_box_para">
                {formatTimeAgo(post.createdAt)} .{" "}
                <a href="#">{post.visibility}</a>
              </p>
            </div>
          </div>
          {post.isOwn && (
            <div
              className="_feed_inner_timeline_post_box_dropdown"
              ref={dropdownRef}
            >
              <div className="_feed_timeline_post_dropdown">
                <button
                  onClick={() => { setDropdownOpen(!dropdownOpen); setVisibilityOpen(false); }}
                  className="_feed_timeline_post_dropdown_link"
                >
                  <svg width="4" height="17" viewBox="0 0 4 17" fill="none">
                    <circle cx="2" cy="2" r="2" fill="#C4C4C4" />
                    <circle cx="2" cy="8" r="2" fill="#C4C4C4" />
                    <circle cx="2" cy="15" r="2" fill="#C4C4C4" />
                  </svg>
                </button>
              </div>
              {dropdownOpen && !visibilityOpen && (
                <div className="_feed_timeline_dropdown show">
                  <ul className="_feed_timeline_dropdown_list">
                    <li className="_feed_timeline_dropdown_item">
                      <button
                        onClick={() => setDropdownOpen(false)}
                        className="_feed_timeline_dropdown_link"
                      >
                        <span>
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path stroke="#1890FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M14.25 15.75L9 12l-5.25 3.75v-12a1.5 1.5 0 011.5-1.5h7.5a1.5 1.5 0 011.5 1.5v12z"/>
                          </svg>
                        </span>
                        Save Post
                      </button>
                    </li>
                    <li className="_feed_timeline_dropdown_item">
                      <button
                        onClick={() => setDropdownOpen(false)}
                        className="_feed_timeline_dropdown_link"
                      >
                        <span>
                          <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                            <path fill="#377DFF" fillRule="evenodd" d="M7.547 19.55c.533.59 1.218.915 1.93.915.714 0 1.403-.324 1.938-.916a.777.777 0 011.09-.056c.318.284.344.77.058 1.084-.832.917-1.927 1.423-3.086 1.423h-.002c-1.155-.001-2.248-.506-3.077-1.424a.762.762 0 01.057-1.083.774.774 0 011.092.057zM9.527 0c4.58 0 7.657 3.543 7.657 6.85 0 1.702.436 2.424.899 3.19.457.754.976 1.612.976 3.233-.36 4.14-4.713 4.478-9.531 4.478-4.818 0-9.172-.337-9.528-4.413-.003-1.686.515-2.544.973-3.299l.161-.27c.398-.679.737-1.417.737-2.918C1.871 3.543 4.948 0 9.528 0zm0 1.535c-3.6 0-6.11 2.802-6.11 5.316 0 2.127-.595 3.11-1.12 3.978-.422.697-.755 1.247-.755 2.444.173 1.93 1.455 2.944 7.986 2.944 6.494 0 7.817-1.06 7.988-3.01-.003-1.13-.336-1.681-.757-2.378-.526-.868-1.12-1.851-1.12-3.978 0-2.514-2.51-5.316-6.111-5.316z" clipRule="evenodd"/>
                          </svg>
                        </span>
                        Turn On Notification
                      </button>
                    </li>
                    <li className="_feed_timeline_dropdown_item">
                      <button
                        onClick={() => setDropdownOpen(false)}
                        className="_feed_timeline_dropdown_link"
                      >
                        <span>
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path stroke="#1890FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M14.25 2.25H3.75a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5h10.5a1.5 1.5 0 001.5-1.5V3.75a1.5 1.5 0 00-1.5-1.5zM6.75 6.75l4.5 4.5M11.25 6.75l-4.5 4.5"/>
                          </svg>
                        </span>
                        Hide
                      </button>
                    </li>
                    <li className="_feed_timeline_dropdown_item">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setDropdownOpen(false);
                        }}
                        className="_feed_timeline_dropdown_link"
                      >
                        <span>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                          >
                            <path
                              stroke="#1890FF"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.2"
                              d="M8.25 3H3a1.5 1.5 0 00-1.5 1.5V15A1.5 1.5 0 003 16.5h10.5A1.5 1.5 0 0015 15V9.75"
                            />
                            <path
                              stroke="#1890FF"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.2"
                              d="M13.875 1.875a1.591 1.591 0 112.25 2.25L9 11.25 6 12l.75-3 7.125-7.125z"
                            />
                          </svg>
                        </span>
                        Edit Post
                      </button>
                    </li>
                    <li className="_feed_timeline_dropdown_item">
                      <button
                        onClick={() => setVisibilityOpen(true)}
                        className="_feed_timeline_dropdown_link"
                      >
                        <span>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1890FF" strokeWidth="1.5">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          </svg>
                        </span>
                        <span className="flex-1">Change visibility</span>
                        <span className="text-xs capitalize" style={{color:"#999"}}>{post.visibility}</span>
                      </button>
                    </li>
                    <li className="_feed_timeline_dropdown_item">
                      <button
                        onClick={handleDelete}
                        className="_feed_timeline_dropdown_link"
                      >
                        <span>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                          >
                            <path
                              stroke="#1890FF"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.2"
                              d="M2.25 4.5h13.5M6 4.5V3a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0112 3v1.5m2.25 0V15a1.5 1.5 0 01-1.5 1.5h-7.5a1.5 1.5 0 01-1.5-1.5V4.5h10.5zM7.5 8.25v4.5M10.5 8.25v4.5"
                            />
                          </svg>
                        </span>
                        Delete Post
                      </button>
                    </li>
                  </ul>
                </div>
              )}
              {dropdownOpen && visibilityOpen && (
                <div className="_feed_timeline_dropdown _visibility_post_dropdown show">
                  <ul className="_feed_timeline_dropdown_list">
                    <li className="_feed_timeline_dropdown_item _pb-1" style={{borderBottom:"1px solid var(--border-color)",marginBottom:"0.25rem"}}>
                      <button
                        onClick={() => setVisibilityOpen(false)}
                        className="_feed_timeline_dropdown_link text-sm" style={{color:"#999"}}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back
                      </button>
                    </li>
                    <li className="_feed_timeline_dropdown_item">
                      <button
                        onClick={() => {
                          updateMutation.mutate(
                            { id: post.id, data: { visibility: "public" } },
                            { onSuccess: () => setVisibilityOpen(false) }
                          );
                        }}
                        className="_feed_timeline_dropdown_link"
                      >
                        <span>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1890FF" strokeWidth="1.5">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          </svg>
                        </span>
                        <div className="flex-1">
                          <div className="text-sm font-medium">Public</div>
                          <div className="text-xs" style={{color:"#999"}}>Anyone can see this post</div>
                        </div>
                        {post.visibility === "public" && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1890ff" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
                        )}
                      </button>
                    </li>
                    <li className="_feed_timeline_dropdown_item">
                      <button
                        onClick={() => {
                          updateMutation.mutate(
                            { id: post.id, data: { visibility: "private" } },
                            { onSuccess: () => setVisibilityOpen(false) }
                          );
                        }}
                        className="_feed_timeline_dropdown_link"
                      >
                        <span>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1890FF" strokeWidth="1.5">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0110 0v4" />
                          </svg>
                        </span>
                        <div className="flex-1">
                          <div className="text-sm font-medium">Private</div>
                          <div className="text-xs" style={{color:"#999"}}>Only you can see this post</div>
                        </div>
                        {post.visibility === "private" && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1890ff" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>
                        )}
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {isEditing ? (
          <div className="_mar_b16">
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full border rounded px-3 py-2 text-sm outline-none resize-none" style={{borderColor:"#E8E8E8",color:"#333"}}
              rows={3}
            />
            <div className="flex gap-2 _mar_t12">
              <button
                onClick={handleEdit}
                disabled={!editText.trim() || updateMutation.isPending}
                className="text-sm font-semibold bg-transparent border-0 cursor-pointer" style={{color:"#377DFF"}}
              >
                {updateMutation.isPending ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditText(post.text);
                }}
                className="text-sm bg-transparent border-0 cursor-pointer" style={{color:"#999"}}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <h4 className="_feed_inner_timeline_post_title">{post.text}</h4>
        )}

        {post.image && (
          <div className="_feed_inner_timeline_image">
            <img
              src={post.image}
              alt="Post image"
              className="_time_img"
              loading="lazy"
            />
          </div>
        )}
      </div>

      {/* Post reactions section */}
      <div className="_feed_inner_timeline_total_reacts _padd_r24 _padd_l24 _mar_b26">
        <div className="_feed_inner_timeline_total_reacts_image">
          {/* Likes emoji */}
          <span
            className="_react_img1 flex items-center justify-center"
            style={{
              background: "#FFCC4D",
              borderRadius: "50%",
              width: 24,
              height: 24,
              fontSize: 14,
              lineHeight: 1,
              margin: "0 -4px 0 0",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 19 19" fill="none">
              <path
                fill="#664500"
                d="M9.5 11.083c-1.912 0-3.181-.222-4.75-.527-.358-.07-1.056 0-1.056 1.055 0 2.111 2.425 4.75 5.806 4.75 3.38 0 5.805-2.639 5.805-4.75 0-1.055-.697-1.125-1.055-1.055-1.57.305-2.838.527-4.75.527z"
              />
              <path
                fill="#fff"
                d="M4.75 11.611s1.583.528 4.75.528 4.75-.528 4.75-.528-1.056 2.111-4.75 2.111-4.75-2.11-4.75-2.11z"
              />
              <path
                fill="#664500"
                d="M6.333 8.972c.729 0 1.32-.827 1.32-1.847s-.591-1.847-1.32-1.847c-.729 0-1.32.827-1.32 1.847s.591 1.847 1.32 1.847zM12.667 8.972c.729 0 1.32-.827 1.32-1.847s-.591-1.847-1.32-1.847c-.729 0-1.32.827-1.32 1.847s.591 1.847 1.32 1.847z"
              />
            </svg>
          </span>
          
          {/* Love emoji */}
          <span
            className="_react_img flex items-center justify-center"
            style={{
              background: "#FF6B6B",
              borderRadius: "50%",
              width: 24,
              height: 24,
              fontSize: 10,
              margin: "0 -4px 0 0",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
            </svg>
          </span>
          
          {/* Wow emoji */}
          <span
            className="_react_img flex items-center justify-center"
            style={{
              background: "#3B82F6",
              borderRadius: "50%",
              width: 24,
              height: 24,
              fontSize: 10,
              margin: "0 -4px 0 0",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
            </svg>
          </span>
          
          {/* Reaction count */}
          {post.likesCount > 0 ? (
            <span className="_feed_inner_timeline_total_reacts_para">
              {post.likesCount}
            </span>
          ) : (
            <span className="_feed_inner_timeline_total_reacts_para">
              {/* No likes yet */}
            </span>
          )}
        </div>
        <div className="_feed_inner_timeline_total_reacts_txt">
          {/* Comments */}
          <p className="_feed_inner_timeline_total_reacts_para1">
            <button
              onClick={() => setShowComments(!showComments)}
              className="bg-transparent border-0 p-0 cursor-pointer _feed_inner_timeline_total_reacts_para1"
            >
              <span>{post.commentsCount > 0 ? `${post.commentsCount}` : ""}</span>{" "}
              Comment
            </button>
          </p>
          {/* Shares */}
          <p className="_feed_inner_timeline_total_reacts_para2">
            <span>{post.sharesCount ?? 0}</span> Share
          </p>
        </div>
      </div>

      <div className="_feed_inner_timeline_reaction">
        <button
          onClick={handleLike}
          className={`_feed_inner_timeline_reaction_emoji _feed_reaction ${post.isLiked ? "_feed_reaction_active" : ""}`}
          disabled={likeMutation.isPending}
          style={{ opacity: likeMutation.isPending ? 0.6 : 1 }}
        >
          <span className="_feed_inner_timeline_reaction_link">
            {post.isLiked ? (
              <span>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="#377DFF">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                </svg>
                Liked
              </span>
            ) : (
              <span>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                </svg>
                Like
              </span>
            )}
          </span>
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="_feed_reaction"
        >
          <span className="_feed_inner_timeline_reaction_link">
            <svg
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              stroke="#666"
              strokeWidth="1.5"
            >
              <path d="M1 10.5c0-.464 0-.696.009-.893A9 9 0 019.607 1.01C9.804 1 10.036 1 10.5 1v0c.464 0 .696 0 .893.009a9 9 0 018.598 8.598c.009.197.009.429.009.893v6.046c0 1.36 0 2.041-.317 2.535a2 2 0 01-.602.602c-.494.317-1.174.317-2.535.317H10.5c-.464 0-.696 0-.893-.009a9 9 0 01-8.598-8.598C1 11.196 1 10.964 1 10.5v0z" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.938 9.313h7.125M10.5 14.063h3.563"
              />
            </svg>
            Comment
          </span>
        </button>
        <button className="_feed_reaction">
          <span className="_feed_inner_timeline_reaction_link">
            <svg
              width="24"
              height="21"
              viewBox="0 0 24 21"
              fill="none"
              stroke="#666"
              strokeWidth="1.5"
            >
              <path
                strokeLinejoin="round"
                d="M23 10.5L12.917 1v5.429C3.267 6.429 1 13.258 1 20c2.785-3.52 5.248-5.429 11.917-5.429V20L23 10.5z"
              />
            </svg>
            Share
          </span>
        </button>
      </div>

      <div className="_feed_inner_timeline_cooment_area">
        <div className="_feed_inner_comment_box">
          <form
            className="_feed_inner_comment_box_form"
            onSubmit={handleCommentSubmit}
          >
            <div className="_feed_inner_comment_box_content">
              <div className="_feed_inner_comment_box_content_image">
                <img src="/people1.png" alt="" className="_comment_img" />
              </div>
              <div className="_feed_inner_comment_box_content_txt">
                <textarea
                  className="form-control _comment_textarea"
                  placeholder="Write a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleCommentSubmit(e);
                    }
                  }}
                />
              </div>
            </div>
            <div className="_feed_inner_comment_box_icon">
              <button
                type="submit"
                className="_feed_inner_comment_box_icon_btn"
                disabled={!newComment.trim() || createComment.isPending}
                style={{ opacity: !newComment.trim() || createComment.isPending ? 0.5 : 1, cursor: !newComment.trim() || createComment.isPending ? "not-allowed" : "pointer" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1890FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>

      {showComments && <CommentSection postId={post.id} />}
    </div>
  );
}