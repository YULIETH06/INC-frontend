import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import {
    useDebouncedValue,
} from "../common/useDebouncedValue";

import type {
    AuditLog,
    AuditModule,
} from "../../interfaces/audit/auditLog.interface";

import type {
    UserOption,
} from "../../interfaces/users/user.interface";

import {
    getAuditLogs,
} from "../../services/audit/auditLogService";

import {
    getUserOptions,
} from "../../services/users/userService";

import {
    getErrorMessage,
} from "../../utils/common/getErrorMessage";

// Pestaña seleccionada: todos los módulos o uno en particular.
export type AuditModuleTab = "ALL" | AuditModule;

// Hook encargado de consultar y filtrar la auditoría.
export const useAuditLogs = () => {
    // Pestaña y filtros.
    const [
        moduleTab,
        setModuleTab,
    ] = useState<AuditModuleTab>("ALL");

    const [actionFilter, setActionFilter] = useState("");
    const [userFilter, setUserFilter] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");

    // Texto del buscador.
    const [searchTerm, setSearchTerm] = useState("");

    // Espera a que el usuario deje de escribir antes de buscar.
    const debouncedSearch = useDebouncedValue(searchTerm.trim());

    // Página actual de la tabla (la tabla de MUI empieza en 0)
    // y cantidad de registros por página.
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // Resultado de la consulta.
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [total, setTotal] = useState(0);

    // Número de la última consulta enviada.
    // Sirve para ignorar respuestas viejas cuando se cambia de página o filtro rápido.
    const requestIdRef = useRef(0);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    // Usuarios para el filtro "Usuario".
    const [users, setUsers] = useState<UserOption[]>([]);
    const [loadingUsers, setLoadingUsers] = useState(false);

    // Consulta la página actual de la auditoría con la pestaña y los filtros actuales.
    const loadLogs = useCallback(async () => {
        const requestId = ++requestIdRef.current;

        try {
            setRefreshing(true);
            setError("");

            const data = await getAuditLogs({
                module:
                    moduleTab === "ALL"
                        ? undefined
                        : moduleTab,
                action: actionFilter || undefined,
                actorUserId: userFilter
                    ? Number(userFilter)
                    : undefined,
                search: debouncedSearch || undefined,
                dateFrom: dateFrom || undefined,
                dateTo: dateTo || undefined,

                // El backend cuenta las páginas desde 1.
                page: page + 1,
                pageSize: rowsPerPage,
            });

            // Si mientras tanto se envió otra consulta, se ignora esta respuesta.
            if (requestId !== requestIdRef.current) {
                return;
            }

            setLogs(data.logs);
            setTotal(data.total);
        } catch (error) {
            if (requestId !== requestIdRef.current) {
                return;
            }

            console.error(error);

            setError(
                getErrorMessage(
                    error,
                    "Error al consultar la auditoría."
                )
            );
        } finally {
            if (requestId === requestIdRef.current) {
                setLoading(false);
                setRefreshing(false);
            }
        }
    }, [
        moduleTab,
        actionFilter,
        userFilter,
        debouncedSearch,
        dateFrom,
        dateTo,
        page,
        rowsPerPage,
    ]);

    // Consulta de nuevo cada vez que cambia la pestaña, un filtro, la búsqueda o la página.
    useEffect(() => {
        loadLogs();
    }, [loadLogs]);

    // Carga los usuarios una sola vez.
    useEffect(() => {
        const loadUsers = async () => {
            try {
                setLoadingUsers(true);

                const data = await getUserOptions();

                setUsers(data.users);
            } catch (error) {
                console.error(error);
            } finally {
                setLoadingUsers(false);
            }
        };

        loadUsers();
    }, []);

    // Al terminar de escribir en el buscador, vuelve a la primera página.
    useEffect(() => {
        setPage(0);
    }, [debouncedSearch]);

    // Cambia de pestaña y vuelve a la primera página.
    // El filtro de acción se limpia, porque cada módulo tiene acciones distintas.
    const changeModuleTab = (
        value: AuditModuleTab
    ) => {
        setModuleTab(value);
        setActionFilter("");
        setPage(0);
    };

    // Cambia un filtro y vuelve a la primera página.
    const changeFilter =
        (setter: (value: string) => void) =>
            (value: string) => {
                setter(value);
                setPage(0);
            };

    // Cambia la cantidad de registros por página y vuelve a la primera página.
    const changeRowsPerPage = (value: number) => {
        setRowsPerPage(value);
        setPage(0);
    };

    // Limpia todos los filtros, sin cambiar la pestaña.
    const clearFilters = () => {
        setActionFilter("");
        setUserFilter("");
        setDateFrom("");
        setDateTo("");
        setPage(0);
    };

    // Indica si hay algún filtro aplicado.
    const hasActiveFilters =
        Boolean(actionFilter) ||
        Boolean(userFilter) ||
        Boolean(dateFrom) ||
        Boolean(dateTo);

    return {
        moduleTab,
        actionFilter,
        userFilter,
        dateFrom,
        dateTo,
        hasActiveFilters,

        searchTerm,
        debouncedSearch,
        page,
        rowsPerPage,

        logs,
        total,
        loading,
        refreshing,
        error,

        users,
        loadingUsers,

        loadLogs,
        changeModuleTab,
        setActionFilter: changeFilter(setActionFilter),
        setUserFilter: changeFilter(setUserFilter),
        setDateFrom: changeFilter(setDateFrom),
        setDateTo: changeFilter(setDateTo),
        setSearchTerm,
        setPage,
        changeRowsPerPage,
        clearFilters,
    };
};