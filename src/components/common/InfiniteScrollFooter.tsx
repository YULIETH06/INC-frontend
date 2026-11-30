import {
    Box,
    Typography,
} from "@mui/material";

import LoadingBox from "./LoadingBox";

interface InfiniteScrollFooterProps {
    // Referencia que devuelve useInfiniteScroll.
    sentinelRef: (node: HTMLElement | null) => void;

    // Indica si se está cargando el siguiente bloque.
    loadingMore: boolean;

    // Indica si quedan más registros por cargar.
    hasMore: boolean;

    // Cantidad de registros que ya se muestran.
    shownCount: number;

    // Cantidad total de registros que cumplen los filtros.
    total: number;
}

// Pie de las listas con scroll infinito.
// Muestra el indicador de carga y cuántos registros se han cargado.
const InfiniteScrollFooter = ({
    sentinelRef,
    loadingMore,
    hasMore,
    shownCount,
    total,
}: InfiniteScrollFooterProps) => {
    const style = {
        container: {
            mt: 2,
        },

        counter: {
            textAlign: "center",
            py: 1,
        },
    };

    return (
        <Box sx={style.container}>
            <Box ref={sentinelRef} />

            {loadingMore && (
                <LoadingBox
                    minHeight={80}
                    size={28}
                />
            )}

            {!loadingMore && shownCount > 0 && (
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={style.counter}
                >
                    {hasMore
                        ? `Mostrando ${shownCount} de ${total}`
                        : total === 1
                            ? "Se muestra 1 registro"
                            : `Se muestran los ${total} registros`}
                </Typography>
            )}
        </Box>
    );
};

export default InfiniteScrollFooter;