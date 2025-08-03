import { useEffect, useState } from "react";
import TagServices from "../../services/tag-services.tsx";
import BlogServices from "../../services/blog-services.tsx";
import Toast from "../../components/toast.tsx";
import AdPlaceholder from "../../components/ad-placeholer.tsx";
import "./dashboard.css";
import type { TagDto } from "../../models/tags/tag-dto.ts";
import { Heart, HeartCrack, MessageCircle, LogOut as SignOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AuthServices from "../../services/auth-services.tsx";
import FullScreenLoader from "../../components/full-screen-loader.tsx";
import AddTagWindow from "../../components/add-tag-window.tsx";
import FormatDate from "../../components/format-date.tsx";
import AddBlogWindow from "../../components/add-blog-window.tsx";
import ViewComments from "../../components/view-comments.tsx";


export default function Dashboard() {
    const [tags, setTags] = useState<TagDto[]>([]);
    const [selectedTagId, setSelectedTagId] = useState<string | null>(null);
    const [selectedTagData, setSelectedTagData] = useState<any | null>(null);
    const [blogs, setBlogs] = useState<any[]>([]);
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isAddTagVisible, setIsAddTagVisible] = useState(false);
    const [isAddBlogVisible, setIsAddBlogVisible] = useState(false);
    const [selectedBlogForComments, setSelectedBlogForComments] = useState<any | null>(null);
    const [isCommentViewVisible, setIsCommentViewVisible] = useState(false);


    const navigate = useNavigate();

    const fetchBlogsByTag = async (tagId: string, preserveOrder: boolean) => {
        try {
            const result = await BlogServices.getBlogsByTag(tagId);
            if (!result || result.errorMessage) {
                setToastMessage(result?.errorMessage ?? "No data returned from service");
                setBlogs([]);
                setSelectedTagData(null);
            } else {
                let updatedBlogs = result.blogs ?? [];

                if (!preserveOrder) {
                    updatedBlogs = updatedBlogs.sort(
                        (a, b) => (b.likeCount + b.dislikeCount + b.commentCount) - (a.likeCount + a.dislikeCount + a.commentCount)
                    );
                } else {
                    const currentOrder = blogs.map(b => b.id);
                    updatedBlogs = currentOrder
                        .map(id => updatedBlogs.find(b => b.id === id))
                        .filter(Boolean);
                }

                setBlogs(updatedBlogs);
                setSelectedTagData(result.tag ?? null);
            }
        } catch (err) {
            console.error("Error fetching blogs by tag:", err);
            setToastMessage("Unexpected error occurred while fetching blogs.");
            setBlogs([]);
            setSelectedTagData(null);
        }
    };

    const fetchTagsAndBlogs = async (preserveOrder = false) => {
        setIsLoading(true);
        try {
            const { tags, errorMessage } = await TagServices.getAllTags();
            if (errorMessage) {
                setToastMessage(errorMessage);
                setTags([]);
                setSelectedTagId(null);
                setSelectedTagData(null);
                setBlogs([]);
                setIsLoading(false);
                return;
            }

            const sortedTags = tags.sort((a, b) => (b.blogCount ?? 0) - (a.blogCount ?? 0));
            setTags(sortedTags);

            if (sortedTags.length > 0) {
                const latestTagId = sortedTags[0].id;
                setSelectedTagId(latestTagId);
                await fetchBlogsByTag(latestTagId, preserveOrder);
            } else {
                setSelectedTagId(null);
                setSelectedTagData(null);
                setBlogs([]);
            }
        } catch (err) {
            console.error("Error fetching tags or blogs:", err);
            setToastMessage("Unexpected error occurred while fetching data.");
            setTags([]);
            setSelectedTagId(null);
            setSelectedTagData(null);
            setBlogs([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTagsAndBlogs(false); // On first load, do not preserve order
    }, []);

    const handleTagClick = async (tagId: string) => {
        setSelectedTagId(tagId);
        await fetchBlogsByTag(tagId, false);
    };

    const handleLike = async (blogId: string, isUserLiked: boolean) => {
        try {
            const result = isUserLiked
                ? await BlogServices.unlikeBlog(blogId)
                : await BlogServices.likeBlog(blogId);

            if (!result.success) {
                setToastMessage(result.errorMessage ?? "Failed to update like status.");
                return;
            }

            if (selectedTagId) {
                await fetchBlogsByTag(selectedTagId, true);
            }
        } catch (err) {
            console.error("Error updating like status:", err);
            setToastMessage("An unexpected error occurred, sorry ://");
        }
    };

    const handleDislike = async (blogId: string, isUserDisliked: boolean) => {
        try {
            const result = isUserDisliked
                ? await BlogServices.undislikeBlog(blogId)
                : await BlogServices.dislikeBlog(blogId);

            if (!result.success) {
                setToastMessage(result.errorMessage ?? "Failed to update dislike status.");
                return;
            }

            if (selectedTagId) {
                await fetchBlogsByTag(selectedTagId, true);
            }
        } catch (err) {
            console.error("Error updating dislike status:", err);
            setToastMessage("An unexpected error occurred, sorry ://");
        }
    };

    const handleSignOut = async () => {
        const result = await AuthServices.signOut();
        if (result.isSucceeded) {
            navigate("/sign-in");
        } else {
            setToastMessage(result.errorMessage ?? "Sign out failed.");
        }
    };

    return (
        <>
            {isLoading && <FullScreenLoader />}
            <div className={`dashboard-container ${(isAddTagVisible || isAddBlogVisible || isCommentViewVisible) ? "blurred" : ""}`}>
                {isAddTagVisible && (
                    <AddTagWindow
                        onClose={async () => {
                            setIsAddTagVisible(false);
                            await fetchTagsAndBlogs(false); // Do not preserve order after adding a tag
                        }}
                    />
                )}

                {isAddBlogVisible && (
                    <AddBlogWindow
                        tagId={selectedTagId ?? ""}
                        onClose={async (isUsed) => {
                            setIsAddBlogVisible(false);
                            if (isUsed && selectedTagId) {
                                await fetchBlogsByTag(selectedTagId, false); // Reorder on blog add
                            }
                        }}
                    />
                )}

                {isCommentViewVisible && selectedBlogForComments && (
                    <ViewComments
                        selectedBlog={selectedBlogForComments}
                        onClose={async (shouldReload = false) => {
                            setIsCommentViewVisible(false);
                            if (shouldReload && selectedTagId) {
                                await fetchBlogsByTag(selectedTagId, true);
                            }
                        }}
                    />
                )}


                <div className={`sidebar ${(isAddTagVisible || isAddBlogVisible || isCommentViewVisible) ? "blurred" : ""}`}>
                    <div className="sidebar-content">
                        <ul className="tag-list">
                            {tags.map((tag) => (
                                <li
                                    key={tag.id}
                                    data-id={tag.id}
                                    onClick={() => handleTagClick(tag.id)}
                                    className={selectedTagId === tag.id ? "selected" : ""}
                                >
                                    #{tag.name} <span className="blog-count">({tag.blogCount})</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button className="add-tag-button" onClick={() => setIsAddTagVisible(true)}>
                        Add Tag
                    </button>
                </div>

                <div className={`main-content ${(isAddTagVisible || isAddBlogVisible || isCommentViewVisible) ? "blurred" : ""}`}>
                    <div className="signout-button" onClick={handleSignOut}>
                        <SignOut size={24} />
                    </div>
                    <div className="top">
                        {selectedTagData ? (
                            <>
                                <h1>{selectedTagData.name}</h1>
                                <div className="bottom-row">
                                    <p>
                                        Generated by <strong>{selectedTagData.userName ?? "Unknown"}</strong> on{" "}
                                        <strong>{FormatDate(selectedTagData.generatedDate)}</strong> – showing{" "}
                                        {blogs.length} blog{blogs.length !== 1 ? "s" : ""}
                                    </p>
                                    <button className="add-blog-button" onClick={() => setIsAddBlogVisible(true)}>
                                        Add Blog
                                    </button>
                                </div>
                            </>
                        ) : (
                            <h1>Dashboard</h1>
                        )}
                    </div>

                    <ul>
                        {blogs.map((blog, idx) => (
                            <li key={idx} className="blog-item">
                                <h3>{blog.blogHeader}</h3>
                                <p>{blog.blogContent}</p>
                                <small>By: {blog.userName ?? "Unknown"}</small>

                                <div className="icon-container">
                                    <MessageCircle
                                        size={18}
                                        color="white"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => {
                                            setSelectedBlogForComments(blog);
                                            setIsCommentViewVisible(true);
                                        }}
                                    />


                                    <span className="count">{blog.commentCount}</span>

                                    <Heart
                                        size={20}
                                        style={{
                                            color: blog.isUserLiked ? "#ff4c8b" : "white",
                                            fill: blog.isUserLiked ? "#ffe6f0" : "none",
                                        }}
                                        onClick={() => handleLike(blog.id, blog.isUserLiked)}
                                    />
                                    <span className="count">{blog.likeCount}</span>

                                    <HeartCrack
                                        size={20}
                                        style={{
                                            color: blog.isUserDisliked ? "#ff4c8b" : "white",
                                            fill: blog.isUserDisliked ? "#ffe6f0" : "none",
                                        }}
                                        onClick={() => handleDislike(blog.id, blog.isUserDisliked)}
                                    />
                                    <span className="count">{blog.dislikeCount}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={`advertisement ${(isAddTagVisible || isAddBlogVisible || isCommentViewVisible) ? "blurred" : ""}`}>
                    <AdPlaceholder />
                </div>

                <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
            </div>
        </>
    );
}
