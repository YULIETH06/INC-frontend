import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    getPersonnelCandidateValidations,
} from "../../../services/humanTalent/candidateValidation/personnelCandidateValidationService";

import { getErrorMessage } from "../../../utils/common/getErrorMessage";

import {
    useDebouncedValue,
} from "../../common/useDebouncedValue";

import type {
    PersonnelCandidateValidationListItem,
} from "../../../interfaces/humanTalent/candidateValidation/personnelCandidateValidation.interface";

// Hook encargado de consultar los candidatos disponibles para validación.
export const usePersonnelCandidateValidations = () => {
    // Candidatos de la página actual.
    const [
        candidates,
        setCandidates,
    ] = useState<PersonnelCandidateValidationListItem[]>([]);

    // Cantidad total de candidatos que cumplen la búsqueda.
    const [total, setTotal] =
        useState(0);

    // Permiso para gestionar las validaciones.
    const [
        canManageValidation,
        setCanManageValidation,
    ] = useState(false);

    // Página actual de la tabla (la tabla de MUI empieza en 0)
    // y cantidad de candidatos por página.
    const [page, setPage] =
        useState(0);

    const [rowsPerPage, setRowsPerPage] =
        useState(10);

    // Texto del buscador.
    const [searchTerm, setSearchTerm] =
        useState("");

    // Espera a que el usuario deje de escribir antes de buscar.
    const debouncedSearch =
        useDebouncedValue(searchTerm.trim());

    // Controla la carga inicial de la pantalla.
    // Al cambiar de página o buscar no se vuelve a mostrar.
    const [
        loadingCandidates,
        setLoadingCandidates,
    ] = useState(true);

    // Error producido al consultar los candidatos.
    const [loadError, setLoadError] =
        useState("");

    // Número de la última consulta enviada.
    // Sirve para ignorar respuestas viejas cuando se cambia de página o búsqueda rápido.
    const requestIdRef = useRef(0);

    // Consulta la página actual de candidatos con la búsqueda actual.
    const loadCandidates = async () => {
        const requestId = ++requestIdRef.current;

        try {
            setLoadError("");

            const response =
                await getPersonnelCandidateValidations({
                    search: debouncedSearch || undefined,

                    // El backend cuenta las páginas desde 1.
                    page: page + 1,
                    pageSize: rowsPerPage,
                });

            // Si mientras tanto se envió otra consulta, se ignora esta respuesta.
            if (requestId !== requestIdRef.current) {
                return;
            }

            setCandidates(
                response.candidates
            );

            setTotal(
                response.total
            );

            setCanManageValidation(
                response.canManageValidation
            );
        } catch (error: unknown) {
            if (requestId !== requestIdRef.current) {
                return;
            }

            console.error(error);

            setCandidates([]);
            setTotal(0);
            setCanManageValidation(false);

            setLoadError(
                getErrorMessage(
                    error,
                    "Error al cargar los candidatos disponibles para validación."
                )
            );
        } finally {
            if (requestId === requestIdRef.current) {
                setLoadingCandidates(false);
            }
        }
    };

    // Cambia la cantidad de candidatos por página y vuelve a la primera página.
    const changeRowsPerPage = (value: number) => {
        setRowsPerPage(value);
        setPage(0);
    };

    // Al terminar de escribir en el buscador, vuelve a la primera página.
    useEffect(() => {
        setPage(0);
    }, [debouncedSearch]);

    // Consulta al abrir la vista y cada vez que cambian
    // la página, las filas por página o la búsqueda.
    useEffect(() => {
        loadCandidates();
    }, [page, rowsPerPage, debouncedSearch]);

    return {
        candidates,
        total,
        canManageValidation,

        page,
        rowsPerPage,
        searchTerm,
        debouncedSearch,
        setPage,
        setSearchTerm,
        changeRowsPerPage,

        loadingCandidates,
        loadError,

        loadCandidates,
    };
};