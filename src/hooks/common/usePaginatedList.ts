import { useEffect, useRef, useState } from "react";
import { getErrorMessage } from "../../utils/common/getErrorMessage";

// Bloque de registros que devuelve el backend.
export interface CursorPage<T> {
    items: T[];
    total: number;
    hasMore: boolean;
    nextCursor: number | null;
}

interface UsePaginatedListParams<T> {
    // Pide un bloque al backend. Sin cursor pide el primer bloque.
    fetchPage: (cursor?: number) => Promise<CursorPage<T>>;

    // Cuando este texto cambia, la lista se vuelve a cargar desde el inicio.
    // Normalmente son los filtros convertidos con JSON.stringify.
    reloadKey: string;

    // Mensaje que se muestra si falla la carga del primer bloque.
    errorMessage: string;

    // Se llama si falla la carga de un bloque siguiente.
    onLoadMoreError?: (message: string) => void;
}

// Maneja una lista que se carga por bloques con scroll infinito.
// Guarda los registros cargados, el total y si quedan más por cargar.
export const usePaginatedList = <T extends { id: number }>({
    fetchPage,
    reloadKey,
    errorMessage,
    onLoadMoreError,
}: UsePaginatedListParams<T>) => {
    // Registros cargados hasta el momento.
    const [items, setItems] = useState<T[]>([]);

    // Cantidad total de registros que cumplen los filtros.
    const [total, setTotal] = useState(0);

    // Indica si quedan más registros por cargar.
    const [hasMore, setHasMore] = useState(false);

    // Id que se envía para pedir el siguiente bloque.
    const [nextCursor, setNextCursor] = useState<number | null>(null);

    // Controla la carga del primer bloque.
    const [loading, setLoading] = useState(true);

    // Controla la carga de los bloques siguientes.
    const [loadingMore, setLoadingMore] = useState(false);

    // Error al cargar el primer bloque.
    const [error, setError] = useState("");

    // Número de la última consulta enviada.
    // Sirve para ignorar respuestas viejas cuando los filtros cambian rápido.
    const requestIdRef = useRef(0);

    // Carga el primer bloque y reemplaza la lista.
    const reload = async () => {
        const requestId = ++requestIdRef.current;

        try {
            setLoading(true);
            setError("");

            const page = await fetchPage();

            // Si mientras tanto se envió otra consulta, se ignora esta respuesta.
            if (requestId !== requestIdRef.current) {
                return;
            }

            setItems(page.items);
            setTotal(page.total);
            setHasMore(page.hasMore);
            setNextCursor(page.nextCursor);
        } catch (error) {
            if (requestId !== requestIdRef.current) {
                return;
            }

            console.error(error);

            setItems([]);
            setTotal(0);
            setHasMore(false);
            setNextCursor(null);
            setError(getErrorMessage(error, errorMessage));
        } finally {
            if (requestId === requestIdRef.current) {
                setLoading(false);
                setLoadingMore(false);
            }
        }
    };

    // Carga el siguiente bloque y lo agrega al final de la lista.
    const loadMore = async () => {
        if (!hasMore || loading || loadingMore || nextCursor === null) {
            return;
        }

        const requestId = requestIdRef.current;

        try {
            setLoadingMore(true);

            const page = await fetchPage(nextCursor);

            // Si la lista se recargó mientras tanto, se ignora este bloque.
            if (requestId !== requestIdRef.current) {
                return;
            }

            // Evita duplicados si algún registro ya estaba en la lista.
            setItems((prev) => {
                const loadedIds = new Set(prev.map((item) => item.id));

                return [
                    ...prev,
                    ...page.items.filter((item) => !loadedIds.has(item.id)),
                ];
            });

            setTotal(page.total);
            setHasMore(page.hasMore);
            setNextCursor(page.nextCursor);
        } catch (error) {
            if (requestId !== requestIdRef.current) {
                return;
            }

            console.error(error);

            // Se detiene el scroll para no repetir el error en ciclo.
            // Al actualizar la lista se vuelve a intentar.
            setHasMore(false);

            onLoadMoreError?.(
                getErrorMessage(error, "Error al cargar más registros.")
            );
        } finally {
            if (requestId === requestIdRef.current) {
                setLoadingMore(false);
            }
        }
    };

    // Carga el primer bloque al iniciar y cada vez que cambia reloadKey.
    useEffect(() => {
        reload();
    }, [reloadKey]);

    return {
        items,
        setItems,
        total,
        setTotal,
        hasMore,
        loading,
        loadingMore,
        error,
        reload,
        loadMore,
    };
};
