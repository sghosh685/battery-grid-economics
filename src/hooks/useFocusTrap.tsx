/**
 * Focus Trap Hook (UI/UX Designer requirement)
 * Traps keyboard focus within an element (e.g., modal dialogs)
 * for accessibility compliance (WCAG 2.1 AA)
 */

import { useEffect, useRef, useCallback } from "react";

const FOCUSABLE_SELECTORS = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
].join(", ");

export function useFocusTrap(isActive: boolean = true) {
    const containerRef = useRef<HTMLDivElement>(null);
    const previousActiveElement = useRef<HTMLElement | null>(null);

    const getFocusableElements = useCallback(() => {
        if (!containerRef.current) return [];
        return Array.from(
            containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS)
        ).filter((el) => el.offsetParent !== null); // Filter out hidden elements
    }, []);

    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key !== "Tab" || !containerRef.current) return;

            const focusableElements = getFocusableElements();
            if (focusableElements.length === 0) return;

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey) {
                // Shift + Tab: going backwards
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                // Tab: going forward
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        },
        [getFocusableElements]
    );

    useEffect(() => {
        if (!isActive) return;

        // Store the previously focused element
        previousActiveElement.current = document.activeElement as HTMLElement;

        // Focus the first focusable element in the container
        const focusableElements = getFocusableElements();
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }

        // Add event listener for Tab key
        document.addEventListener("keydown", handleKeyDown);

        // Cleanup
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            // Return focus to the previously focused element
            if (previousActiveElement.current) {
                previousActiveElement.current.focus();
            }
        };
    }, [isActive, handleKeyDown, getFocusableElements]);

    return containerRef;
}

/**
 * Focus Trap Wrapper Component
 * Wraps children in a focus-trapped container
 */
interface FocusTrapProps {
    children: React.ReactNode;
    isActive?: boolean;
    className?: string;
}

export function FocusTrap({ children, isActive = true, className = "" }: FocusTrapProps) {
    const containerRef = useFocusTrap(isActive);

    return (
        <div ref={containerRef} className={className}>
            {children}
        </div>
    );
}
