export interface Comment {
    id: string;
    userName: string;
    content: string;
    createdAt: string;
    likeCount: number;
    dislikeCount: number;
    isUserLiked: boolean;
    isUserDisliked: boolean;
}
