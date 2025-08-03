import Config from "./config.tsx";

const domain = Config.DOMAIN;
const defaultErrorMessage = Config.DEFAULT_ERROR_MESSAGE;

const BlogServices = {
    async getBlogsByTag(tagId: string): Promise<{ tag?: any; blogs: any[]; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/blog/get/${tagId}`, {
                method: "GET",
                credentials: "include",
            });
            console.log(`${domain}/api/blog/get/${tagId}`);

            if (!response.ok) {
                let errorMessage = defaultErrorMessage;
                try {
                    const errorData = await response.json();
                    if (typeof errorData === "string") {
                        errorMessage = errorData;
                    } else if (typeof errorData?.message === "string") {
                        errorMessage = errorData.message;
                    }
                } catch (e) {
                    // fallback to defaultErrorMessage
                }

                return {
                    tag: undefined,
                    blogs: [],
                    errorMessage,
                };
            }

            const data = await response.json();
            return {
                tag: data.tag,
                blogs: data.blogs,
                errorMessage: undefined,
            };
        } catch (error) {
            console.error("Failed to fetch blogs by tag", error);
            return { tag: undefined, blogs: [], errorMessage: defaultErrorMessage };
        }
    },

    async likeBlog(blogId: string): Promise<{ success: boolean; errorMessage?: string }> {
        return this.postReaction("like", blogId);
    },

    async unlikeBlog(blogId: string): Promise<{ success: boolean; errorMessage?: string }> {
        return this.postReaction("unlike", blogId);
    },

    async dislikeBlog(blogId: string): Promise<{ success: boolean; errorMessage?: string }> {
        return this.postReaction("dislike", blogId);
    },

    async undislikeBlog(blogId: string): Promise<{ success: boolean; errorMessage?: string }> {
        return this.postReaction("undislike", blogId);
    },

    // Helper to reduce duplication
    async postReaction(
        action: "like" | "unlike" | "dislike" | "undislike",
        blogId: string
    ): Promise<{ success: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/blog/${action}/${blogId}`, {
                method: "POST",
                credentials: "include",
            });

            if (response.ok) {
                return { success: true };
            } else {
                let errorMessage = defaultErrorMessage;
                try {
                    const errorData = await response.json();
                    if (typeof errorData === "string") {
                        errorMessage = errorData;
                    } else if (typeof errorData?.message === "string") {
                        errorMessage = errorData.message;
                    }
                } catch (e) {
                    // fallback to defaultErrorMessage
                }

                return { success: false, errorMessage };
            }
        } catch (error) {
            console.error(`Failed to ${action} blog`, error);
            return { success: false, errorMessage: defaultErrorMessage };
        }
    },

    async addBlog(tagId: string, blogHeader: string, blogContent: string): Promise<{ success: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/blog/create/${tagId}`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    blogHeader,
                    blogContent,
                }),
            });

            if (response.ok) {
                return { success: true };
            } else {
                let errorMessage = defaultErrorMessage;
                try {
                    const errorData = await response.json();
                    if (typeof errorData === "string") {
                        errorMessage = errorData;
                    } else if (typeof errorData?.message === "string") {
                        errorMessage = errorData.message;
                    }
                } catch (e) {
                    // fallback to defaultErrorMessage
                }

                return { success: false, errorMessage };
            }
        } catch (error) {
            console.error("Failed to create blog", error);
            return { success: false, errorMessage: defaultErrorMessage };
        }
    },
};

export default BlogServices;
