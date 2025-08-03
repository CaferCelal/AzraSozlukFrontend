import React, {useEffect, useState} from "react";
import type { SelectedBlog } from "../models/blog-comment/selected-blog.tsx";
import type { Comment } from "../models/blog-comment/comment.tsx";
import { Heart, HeartCrack, MessageCirclePlus, X } from "lucide-react";
import FormatDate from "./format-date.tsx";
import BlogServices from "../services/blog-services.tsx";
import AddCommentWindow from "./add-comment-window.tsx";
import CommentServices from "../services/comment-services.tsx";

interface ViewCommentsProps {
    selectedBlog: SelectedBlog;
    onClose: () => void;
}

const ViewComments: React.FC<ViewCommentsProps> = ({ selectedBlog, onClose }) => {
    const [blogState, setBlogState] = useState(selectedBlog);
    const [showAddComment, setShowAddComment] = useState(false);

    const [comments, setComments] = useState<Comment[]>([]);

    const handleLikeBlog = async (blogId: string, isLiked: boolean) => {
        try {
            let response;
            if (isLiked) {
                response = await BlogServices.unlikeBlog(blogId);
            } else {
                response = await BlogServices.likeBlog(blogId);
                if (blogState.isUserDisliked) {
                    await BlogServices.undislikeBlog(blogId);
                }
            }

            if (response.success) {
                setBlogState((prev) => ({
                    ...prev,
                    isUserLiked: !isLiked,
                    isUserDisliked: isLiked ? prev.isUserDisliked : false,
                    likeCount: isLiked ? prev.likeCount - 1 : prev.likeCount + 1,
                    dislikeCount: isLiked
                        ? prev.dislikeCount
                        : prev.dislikeCount - (prev.isUserDisliked ? 1 : 0),
                }));
            } else {
                alert(response.errorMessage ?? "Failed to update like status");
            }
        } catch (error) {
            alert("Failed to update like status");
        }
    };

    const handleDislikeBlog = async (blogId: string, isDisliked: boolean) => {
        try {
            let response;
            if (isDisliked) {
                response = await BlogServices.undislikeBlog(blogId);
            } else {
                response = await BlogServices.dislikeBlog(blogId);
                if (blogState.isUserLiked) {
                    await BlogServices.unlikeBlog(blogId);
                }
            }

            if (response.success) {
                setBlogState((prev) => ({
                    ...prev,
                    isUserDisliked: !isDisliked,
                    isUserLiked: isDisliked ? prev.isUserLiked : false,
                    dislikeCount: isDisliked ? prev.dislikeCount - 1 : prev.dislikeCount + 1,
                    likeCount: isDisliked
                        ? prev.likeCount
                        : prev.likeCount - (prev.isUserLiked ? 1 : 0),
                }));
            } else {
                alert(response.errorMessage ?? "Failed to update dislike status");
            }
        } catch (error) {
            alert("Failed to update dislike status");
        }
    };


    const handleLikeComment = async (commentId: string, isLiked: boolean, isDisliked: boolean) => {
        const updatedComments = [...comments];
        const index = updatedComments.findIndex(c => c.id === commentId);
        if (index === -1) return;

        const comment = updatedComments[index];

        let response;
        if (isLiked) {
            response = await CommentServices.unlikeComment(commentId);
        } else {
            response = await CommentServices.likeComment(commentId);
            if (isDisliked) {
                await CommentServices.undislikeComment(commentId);
            }
        }

        if (response.success) {
            updatedComments[index] = {
                ...comment,
                isUserLiked: !isLiked,
                isUserDisliked: isLiked ? comment.isUserDisliked : false,
                likeCount: isLiked ? comment.likeCount - 1 : comment.likeCount + 1,
                dislikeCount: isLiked
                    ? comment.dislikeCount
                    : comment.dislikeCount - (isDisliked ? 1 : 0),
            };
            setComments(updatedComments);
        } else {
            alert(response.errorMessage ?? "Failed to like comment");
        }
    };

    const handleDislikeComment = async (commentId: string, isDisliked: boolean, isLiked: boolean) => {
        const updatedComments = [...comments];
        const index = updatedComments.findIndex(c => c.id === commentId);
        if (index === -1) return;

        const comment = updatedComments[index];

        let response;
        if (isDisliked) {
            response = await CommentServices.undislikeComment(commentId);
        } else {
            response = await CommentServices.dislikeComment(commentId);
            if (isLiked) {
                await CommentServices.unlikeComment(commentId);
            }
        }

        if (response.success) {
            updatedComments[index] = {
                ...comment,
                isUserDisliked: !isDisliked,
                isUserLiked: isDisliked ? comment.isUserLiked : false,
                dislikeCount: isDisliked ? comment.dislikeCount - 1 : comment.dislikeCount + 1,
                likeCount: isDisliked
                    ? comment.likeCount
                    : comment.likeCount - (isLiked ? 1 : 0),
            };
            setComments(updatedComments);
        } else {
            alert(response.errorMessage ?? "Failed to dislike comment");
        }
    };



    useEffect(() => {
        fetchComments();
    }, [blogState.id]);



    const fetchComments = async () => {
        const res = await CommentServices.getComments(blogState.id);
        if (res.success && res.comments) {
            console.log("Fetched comments: ", res.comments);
            setComments(res.comments);
        } else {
            alert(res.errorMessage ?? "Failed to load comments");
        }
    };



    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
            }}
        >

            {showAddComment && (
                <AddCommentWindow
                    blogId={blogState.id}
                    onClose={(isUsed) => {
                        setShowAddComment(false);
                        if (isUsed) {
                            fetchComments();
                        }
                    }}
                />
            )}

            <div
                style={{
                    position: 'relative',
                    height: "80vh",
                    width: "60vw",
                    backgroundColor: "#ffc0cb",
                    color: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    marginBottom: "1rem",
                    marginRight: "1rem",
                    padding: "1rem 2rem",
                    borderRadius: "12px",
                    overflowY: "scroll",
                    boxSizing: "border-box",

                    // Hide scrollbar cross-browser
                    scrollbarWidth: "none",           // Firefox
                    msOverflowStyle: "none",          // IE 10+
                    overflow: "scroll",
                } as React.CSSProperties}
            >

                <div
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '0.5rem',
                        right: '0.5rem',
                        cursor: 'pointer',
                        color: '#ffe6f0',
                    }}
                >
                    <X />
                </div>

            <div
                style={{
                    backgroundColor:"#ff4c8b",
                    padding: "1rem",
                    borderRadius: "8px",
                }}>
                {/* Blog Header */}
                <h1>{blogState.blogHeader}</h1>

                {/* Blog Content */}
                <p style={{ marginBottom: "0.5rem" }}>{blogState.content}</p>

                {/* Generated by line */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "1rem",
                        color: "#ffffff",
                        fontSize: "0.9rem",
                    }}
                >
                    <p style={{ margin: 0 }}>
                        Generated by <strong>{blogState.userName ?? "Unknown"}</strong> on{" "}
                        <strong>{FormatDate(blogState.createdAt)}</strong>
                    </p>
                </div>

                    {/* Likes/Dislikes Icons for Blog */}
                    <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: "1rem", marginLeft: "auto", justifyContent: "flex-end" }}>
                        <MessageCirclePlus
                            size={20}
                            style={{
                                cursor: "pointer",
                                color: "white",
                            }}
                            onClick={() => setShowAddComment(true)}
                        />

                        <Heart
                            size={20}
                            style={{
                                cursor: "pointer",
                                color: blogState.isUserLiked ? "#ff4c8b" : "white",
                                fill: blogState.isUserLiked ? "#ffe6f0" : "none",
                            }}
                            onClick={() => handleLikeBlog(blogState.id, blogState.isUserLiked)}
                        />
                        <span>{blogState.likeCount}</span>

                        <HeartCrack
                            size={20}
                            style={{
                                cursor: "pointer",
                                color: blogState.isUserDisliked ? "#ff4c8b" : "white",
                                fill: blogState.isUserDisliked ? "#ffe6f0" : "none",
                            }}
                            onClick={() => handleDislikeBlog(blogState.id, blogState.isUserDisliked)}
                        />
                        <span>{blogState.dislikeCount}</span>
                    </div>

                </div>



                {/* Comments Section */}
                <div>
                    <h2>Comments</h2>
                    {comments.map((comment) => (
                        <div
                            key={comment.id}
                            style={{
                                backgroundColor: "#ff4c8b",
                                padding: "1rem",
                                borderRadius: "8px",
                                marginBottom: "0.75rem",
                                color: "#ffffff",
                            }}
                        >
                            <strong>{comment.userName}</strong>
                            <p style={{ margin: "0.25rem 0" }}>{comment.content}</p>

                            <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "flex-end" }}>
                                <Heart
                                    size={16}
                                    style={{
                                        cursor: "pointer",
                                        color: comment.isUserLiked ? "#ff4c8b" : "white",
                                        fill: comment.isUserLiked ? "#ffe6f0" : "none",
                                    }}
                                    onClick={() =>
                                        handleLikeComment(comment.id, comment.isUserLiked, comment.isUserDisliked)}
                                        />
                                <span>{comment.likeCount}</span>

                                <HeartCrack
                                    size={16}
                                    style={{
                                        cursor: "pointer",
                                        color: comment.isUserDisliked ? "#ff4c8b" : "white",
                                        fill: comment.isUserDisliked ? "#ffe6f0" : "none",
                                    }}
                                    onClick={() =>
                                        handleDislikeComment(comment.id, comment.isUserDisliked, comment.isUserLiked)}
                                        />
                                        <span>{comment.dislikeCount}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ViewComments;
