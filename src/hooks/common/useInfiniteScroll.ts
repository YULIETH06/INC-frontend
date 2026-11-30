import { useCallback, useEffect, useRef } from "react";

interface UseInfiniteScrollParams {
    // Indica si quedan más registros por cargar.
    hasMore: boolean;

    // Indica si ya hay una carga en curso.
    loading: boolean;

    // Función que carga el siguiente bloque.
    onLoadMore: () => void;
}

// Carga el siguiente bloque cuando el usuario llega al final de la lista.
// Devuelve una referencia que se pone en un elemento al final de la lista:
// cuando ese elemento aparece en pantalla, se llama a onLoadMore.
export const useInfiniteScroll = ({
    hasMore,
    loading,
    onLoadMore,
}: UseInfiniteScrollParams) => {
    const observerRef = useRef<IntersectionObserver | null>(null);

    // Guarda siempre la versión más reciente de onLoadMore.
    const onLoadMoreRef = useRef(onLoadMore);

    useEffect(() => {
        onLoadMoreRef.current = onLoadMore;
    }, [onLoadMore]);

    const sentinelRef = useCallback(
        (node: HTMLElement | null) => {
            observerRef.current?.disconnect();

            if (!node || !hasMore || loading) {
                return;
            }

            observerRef.current = new IntersectionObserver(
                (entries) => {
                    if (entries[0]?.isIntersecting) {
                        onLoadMoreRef.current();
                    }
                },
                {
                    // Empieza a cargar un poco antes de llegar al final.
                    rootMargin: "200px",
                }
            );

            observerRef.current.observe(node);
        },
        [hasMore, loading]
    );

    // Detiene la observación cuando se cierra la pantalla.
    useEffect(() => {
        return () => observerRef.current?.disconnect();
    }, []);

    return sentinelRef;
};