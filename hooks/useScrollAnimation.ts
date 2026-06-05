"use client";

import { useEffect, useState, RefObject } from "react";

interface UseScrollAnimationOptions {
    threshold?: number;
    rootMargin?: string;
}

/**
 * Custom hook for scroll-triggered animations using Intersection Observer
 * @param ref - React ref to the element to observe
 * @param options - Intersection Observer options
 * @returns isVisible - Boolean indicating if element is in viewport
 */
export function useScrollAnimation(
    ref: RefObject<Element>,
    options: UseScrollAnimationOptions = {}
) {
    const [isVisible, setIsVisible] = useState(false);
    const { threshold = 0.1, rootMargin = "0px" } = options;

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // Optionally unobserve after first intersection
                    observer.unobserve(element);
                }
            },
            {
                threshold,
                rootMargin,
            }
        );

        observer.observe(element);

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, [ref, threshold, rootMargin]);

    return isVisible;
}
