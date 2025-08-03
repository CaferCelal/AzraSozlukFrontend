import Config from "./config.tsx";
import type { TagDto } from "../models/tags/tag-dto.ts";

const domain = Config.DOMAIN;
const defaultErrorMessage = Config.DEFAULT_ERROR_MESSAGE;

const TagServices = {
    async getAllTags(): Promise<{ tags: TagDto[]; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/tag/get`, {
                method: "GET",
                credentials: "include",
            });

            if (!response.ok) {
                const errorData = await response.json();
                return { tags: [], errorMessage: errorData ?? defaultErrorMessage };
            }

            const data = await response.json();
            // data is an array of GetTagDto objects
            return { tags: data || [] };
        } catch (error) {
            console.error("Failed to fetch tags", error);
            return { tags: [], errorMessage: defaultErrorMessage };
        }
    },

    async createTag(name: string): Promise<{ tag?: TagDto; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/tag/create`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name }),
            });

            if (!response.ok) {
                // Try to parse error message if any
                let errorData;
                try {
                    errorData = await response.json();
                } catch {
                    errorData = null;
                }
                return { errorMessage: errorData ?? defaultErrorMessage };
            }

            // Handle empty response body gracefully
            let data;
            try {
                data = await response.json();
            } catch {
                data = undefined;
            }

            return { tag: data };
        } catch (error) {
            console.error("Failed to create tag", error);
            return { errorMessage: defaultErrorMessage };
        }
    }
};

export default TagServices;
