import Config from "./config.tsx";

const domain = Config.DOMAIN;
const defaultErrorMessage = Config.DEFAULT_ERROR_MESSAGE;

const CommentServices = {
    async addComment(blogId: string, commentContent: string): Promise<{ success: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/comment/create/${blogId}`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({commentContent}),
            });

            if (response.ok) {
                return {success: true};
            } else {
                let errorMessage = defaultErrorMessage;
                try {
                    const errorData = await response.json();
                    if (typeof errorData === "string") {
                        errorMessage = errorData;
                    } else if (typeof errorData?.data === "string") {
                        errorMessage = errorData.data;
                    }
                } catch (e) {
                }
                return {success: false, errorMessage};
            }
        } catch (error) {
            console.error("Failed to add comment", error);
            return {success: false, errorMessage: defaultErrorMessage};
        }
    },

    async getComments(blogId: string): Promise<{ success: boolean; comments?: Comment[]; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/comment/get/${blogId}`, {
                method: "GET",
                credentials: "include",
            });

            if (response.ok) {
                const data = await response.json();

                // If backend returns an array directly, wrap it
                const comments = Array.isArray(data) ? data : data.comments;

                return {success: true, comments};
            } else {
                let errorMessage = defaultErrorMessage;
                try {
                    const errorData = await response.json();
                    if (typeof errorData === "string") {
                        errorMessage = errorData;
                    } else if (typeof errorData?.data === "string") {
                        errorMessage = errorData.data;
                    }
                } catch (e) {
                }
                return {success: false, errorMessage};
            }
        } catch (error) {
            console.error("Failed to fetch comments", error);
            return {success: false, errorMessage: defaultErrorMessage};
        }
    },
    async likeComment(commentId: string): Promise<{ success: boolean; errorMessage?: string }> {
        return this.postReaction("like", commentId);
    },

    async unlikeComment(commentId: string): Promise<{ success: boolean; errorMessage?: string }> {
        return this.postReaction("unlike", commentId);
    },

    async dislikeComment(commentId: string): Promise<{ success: boolean; errorMessage?: string }> {
        return this.postReaction("dislike", commentId);
    },

    async undislikeComment(commentId: string): Promise<{ success: boolean; errorMessage?: string }> {
        return this.postReaction("undislike", commentId);
    },

    // Helper
    async postReaction(
        action: "like" | "unlike" | "dislike" | "undislike",
        commentId: string
    ): Promise<{ success: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/comment/${action}/${commentId}`, {
                method: "POST",
                credentials: "include",
            });

            if (response.ok) {
                return {success: true};
            } else {
                let errorMessage = defaultErrorMessage;
                try {
                    const errorData = await response.json();
                    if (typeof errorData === "string") {
                        errorMessage = errorData;
                    } else if (typeof errorData?.message === "string") {
                        errorMessage = errorData.message;
                    }
                } catch (_) {
                    // Use default message
                }

                return {success: false, errorMessage};
            }
        } catch (error) {
            console.error(`Failed to ${action} comment`, error);
            return {success: false, errorMessage: defaultErrorMessage};
        }
    }

};

export default CommentServices;
