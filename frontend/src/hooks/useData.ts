"use client";

import { useState, useEffect, useCallback } from "react";

interface UseDataOptions<T> {
    fetcher: () => Promise<T>;
    fallback: T;
}

function useData<T>({ fetcher, fallback }: UseDataOptions<T>) {
    const [data, setData] = useState<T>(fallback);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const refetch = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetcher();
            setData(result);
        } catch (err) {
            console.warn("Falling back to mock data:", err);
            setError(err as Error);
            setData(fallback);
        } finally {
            setLoading(false);
        }
    }, [fetcher, fallback]);

    useEffect(() => {
        refetch();
    }, [refetch]);

    return { data, loading, error, refetch };
}

// ============ useProjects ============
export function useProjects(params?: {
    category?: string;
    search?: string;
    sort?: "latest" | "popular";
}) {
    const fetcher = useCallback(async () => {
        const searchParams = new URLSearchParams();
        if (params?.category) searchParams.set("category", params.category);
        if (params?.search) searchParams.set("search", params.search);
        if (params?.sort) searchParams.set("sort", params.sort);
        const qs = searchParams.toString();
        const res = await fetch(`/api/projects${qs ? `?${qs}` : ""}`);
        if (!res.ok) throw new Error("Failed to fetch projects");
        return res.json();
    }, [params?.category, params?.search, params?.sort]);

    const { mockProjects } = require("@/lib/mockData");
    return useData({ fetcher, fallback: mockProjects });
}

// ============ useCategories ============
export function useCategories() {
    const fetcher = useCallback(async () => {
        const res = await fetch("/api/categories");
        if (!res.ok) throw new Error("Failed to fetch categories");
        return res.json();
    }, []);

    const { mockCategories } = require("@/lib/mockData");
    return useData({ fetcher, fallback: mockCategories });
}

// ============ useBlog ============
export function useBlog(params?: { status?: string }) {
    const fetcher = useCallback(async () => {
        const searchParams = new URLSearchParams();
        if (params?.status) searchParams.set("status", params.status);
        const qs = searchParams.toString();
        const res = await fetch(`/api/blog${qs ? `?${qs}` : ""}`);
        if (!res.ok) throw new Error("Failed to fetch blog posts");
        return res.json();
    }, [params?.status]);

    const { mockBlogPosts } = require("@/lib/mockData");
    return useData({ fetcher, fallback: mockBlogPosts });
}
