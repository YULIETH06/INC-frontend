import { useEffect, useState } from "react";
import type {
    AgentPqrsSummary,
    AgentPqrView,
    Pqr,
    PqrListFilters,
    PqrPriority,
    PqrStatus,
} from "../../interfaces/pqrs/pqr.interface";
import {
    getAgentPqrsSummary,
    getAvailablePqrs,
    getMyAssignedPqrs,
    takePqr,
    updatePqrPriority,
    updatePqrStatus,
} from "../../services/pqrs/pqrService";
import {
    getSocket,
    listenPqrUnreadCountUpdated,
} from "../../services/sockets/socketService";
import { getErrorMessage } from "../../utils/common/getErrorMessage";
import type { MessageType } from "../../interfaces/common/message.interface";
import { usePaginatedList } from "../common/usePaginatedList";

// Totales en cero mientras se carga el resumen.
const emptySummary: AgentPqrsSummary = {
    available: 0,
    assigned: 0,
    inProgress: 0,
    closed: 0,
};

// Hook encargado de manejar la lógica principal de las PQR del agente.
// Las PQR disponibles y las asignadas se cargan por bloques según los filtros.
export const useAgentPqrs = (filters: PqrListFilters) => {
    // Totales mostrados en las tarjetas de resumen.
    const [summary, setSummary] = useState<AgentPqrsSummary>(emptySummary);

    // Guarda el id de la PQR que se está tomando.
    const [takingPqrId, setTakingPqrId] = useState<number | null>(null);

    // Guarda el id de la PQR cuyo estado se está actualizando.
    const [updatingStatusId, setUpdatingStatusId] = useState<number | null>(
        null
    );

    // Guarda el id de la PQR cuya prioridad se está actualizando.
    const [updatingPriorityId, setUpdatingPriorityId] = useState<number | null>(
        null
    );

    // Controla si se muestran PQR disponibles o asignadas.
    const [activeView, setActiveView] = useState<AgentPqrView>("AVAILABLE");

    // Guarda temporalmente el estado seleccionado por cada PQR.
    const [statusByPqrId, setStatusByPqrId] = useState<
        Record<number, PqrStatus>
    >({});

    // Guarda temporalmente la prioridad seleccionada por cada PQR.
    const [priorityByPqrId, setPriorityByPqrId] = useState<
        Record<number, PqrPriority>
    >({});

    // Guarda qué PQR asignada tiene abierta la vista del chat.
    const [selectedChatPqrId, setSelectedChatPqrId] = useState<number | null>(
        null
    );

    // Mensaje mostrado en el snackbar.
    const [message, setMessage] = useState("");

    // Tipo visual del mensaje: success, error, info o warning.
    const [messageType, setMessageType] = useState<MessageType>("success");

    // Controla si el snackbar está abierto.
    const [openMessage, setOpenMessage] = useState(false);

    // Muestra un mensaje temporal en pantalla.
    const showSnackbar = (text: string, type: MessageType = "success") => {
        setMessage(text);
        setMessageType(type);
        setOpenMessage(true);
    };

    // Cierra el mensaje temporal.
    const closeMessage = () => {
        setOpenMessage(false);
    };

    // Convierte los filtros en texto para detectar cuándo cambian.
    const filtersKey = JSON.stringify(filters);

    // PQR disponibles para ser tomadas, cargadas por bloques.
    const availableList = usePaginatedList<Pqr>({
        fetchPage: async (cursor) => {
            const response = await getAvailablePqrs({
                ...filters,
                cursor,
            });

            return {
                items: response.pqrs,
                total: response.total,
                hasMore: response.hasMore,
                nextCursor: response.nextCursor,
            };
        },
        reloadKey: filtersKey,
        errorMessage: "Error al cargar las PQR disponibles.",
        onLoadMoreError: (text) => showSnackbar(text, "error"),
    });

    // PQR asignadas al agente, cargadas por bloques.
    const assignedList = usePaginatedList<Pqr>({
        fetchPage: async (cursor) => {
            const response = await getMyAssignedPqrs({
                ...filters,
                cursor,
            });

            return {
                items: response.pqrs,
                total: response.total,
                hasMore: response.hasMore,
                nextCursor: response.nextCursor,
            };
        },
        reloadKey: filtersKey,
        errorMessage: "Error al cargar las PQR asignadas.",
        onLoadMoreError: (text) => showSnackbar(text, "error"),
    });

    const availablePqrs = availableList.items;
    const assignedPqrs = assignedList.items;
    const setAssignedPqrs = assignedList.setItems;

    // Lista que se muestra según la vista seleccionada.
    const currentList =
        activeView === "AVAILABLE"
            ? availableList
            : assignedList;

    // Carga los totales de las tarjetas de resumen.
    const loadSummary = async () => {
        try {
            const response = await getAgentPqrsSummary();

            setSummary(response.summary);
        } catch (error) {
            console.error(error);
        }
    };

    // Vuelve a cargar las dos listas desde el inicio y el resumen.
    const loadAgentPqrs = () => {
        availableList.reload();
        assignedList.reload();
        loadSummary();
    };

    // Permite que el agente tome una PQR disponible.
    const handleTakePqr = async (pqrId: number) => {
        try {
            setTakingPqrId(pqrId);

            const response = await takePqr(pqrId);

            // La PQR tomada sale de disponibles.
            availableList.setItems((prev) =>
                prev.filter((pqr) => pqr.id !== pqrId)
            );
            availableList.setTotal((prev) => Math.max(prev - 1, 0));

            // La PQR tomada entra en asignadas.
            setAssignedPqrs((prev) => [response.pqr, ...prev]);
            assignedList.setTotal((prev) => prev + 1);

            loadSummary();

            // Cambia automáticamente a la vista de asignadas para continuar la gestión.
            setActiveView("ASSIGNED");

            showSnackbar(
                response.message || "PQR tomada correctamente.",
                "success"
            );
        } catch (error) {
            console.error(error);

            showSnackbar(
                getErrorMessage(error, "Error al tomar la PQR."),
                "error"
            );
        } finally {
            setTakingPqrId(null);
        }
    };

    // Guarda temporalmente el estado seleccionado antes de enviarlo.
    const handleStatusChange = (pqrId: number, status: PqrStatus) => {
        setStatusByPqrId((prev) => ({
            ...prev,
            [pqrId]: status,
        }));
    };

    // Actualiza el estado de una PQR asignada.
    const handleUpdateStatus = async (pqrId: number) => {
        const selectedStatus = statusByPqrId[pqrId];

        if (!selectedStatus) {
            showSnackbar("Debes seleccionar un estado.", "warning");
            return;
        }

        try {
            setUpdatingStatusId(pqrId);

            const response = await updatePqrStatus(pqrId, selectedStatus);

            // Actualiza la PQR modificada dentro de la lista de asignadas.
            setAssignedPqrs((prev) =>
                prev.map((pqr) => (pqr.id === pqrId ? response.pqr : pqr))
            );

            // El cambio de estado puede mover la PQR entre "En seguimiento" y "Cerradas".
            loadSummary();

            // Limpia el cambio temporal después de guardar.
            setStatusByPqrId((prev) => {
                const updated = { ...prev };
                delete updated[pqrId];
                return updated;
            });

            showSnackbar(
                response.message || "Estado actualizado correctamente.",
                "success"
            );
        } catch (error) {
            console.error(error);

            showSnackbar(
                getErrorMessage(error, "Error al actualizar el estado."),
                "error"
            );
        } finally {
            setUpdatingStatusId(null);
        }
    };

    // Guarda temporalmente la prioridad seleccionada antes de enviarla.
    const handlePriorityChange = (pqrId: number, priority: PqrPriority) => {
        setPriorityByPqrId((prev) => ({
            ...prev,
            [pqrId]: priority,
        }));
    };

    // Actualiza la prioridad de una PQR asignada.
    const handleUpdatePriority = async (pqrId: number) => {
        const selectedPriority = priorityByPqrId[pqrId];

        if (!selectedPriority) {
            showSnackbar("Debes seleccionar una prioridad.", "warning");
            return;
        }

        try {
            setUpdatingPriorityId(pqrId);

            const response = await updatePqrPriority(pqrId, selectedPriority);

            // Actualiza la PQR modificada dentro de la lista de asignadas.
            setAssignedPqrs((prev) =>
                prev.map((pqr) => (pqr.id === pqrId ? response.pqr : pqr))
            );

            // Limpia el cambio temporal después de guardar.
            setPriorityByPqrId((prev) => {
                const updated = { ...prev };
                delete updated[pqrId];
                return updated;
            });

            showSnackbar(
                response.message || "Prioridad actualizada correctamente.",
                "success"
            );
        } catch (error) {
            console.error(error);

            showSnackbar(
                getErrorMessage(error, "Error al actualizar la prioridad."),
                "error"
            );
        } finally {
            setUpdatingPriorityId(null);
        }
    };

    // Abre la vista de chat para responder una PQR asignada.
    const openPqrChat = (pqrId: number) => {
        setSelectedChatPqrId(pqrId);

        // Limpia visualmente el contador al abrir el chat.
        setAssignedPqrs((currentPqrs) =>
            currentPqrs.map((pqr) =>
                pqr.id === pqrId
                    ? {
                        ...pqr,
                        unreadMessagesCount: 0,
                    }
                    : pqr
            )
        );
    };

    // Cierra la vista de chat y regresa al listado del agente.
    const closePqrChat = () => {
        setSelectedChatPqrId(null);
        loadAgentPqrs();
    };

    // PQR seleccionada para mostrar en la vista del chat.
    const selectedChatPqr = assignedPqrs.find(
        (pqr) => pqr.id === selectedChatPqrId
    );

    // Carga el resumen al abrir la vista y escucha actualizaciones del contador de mensajes en tiempo real.
    useEffect(() => {
        loadSummary();

        listenPqrUnreadCountUpdated((data) => {
            setAssignedPqrs((currentPqrs) =>
                currentPqrs.map((pqr) =>
                    pqr.id === data.pqrId
                        ? {
                            ...pqr,
                            unreadMessagesCount: data.unreadMessagesCount,
                        }
                        : pqr
                )
            );
        });

        return () => {
            getSocket()?.off("pqr_unread_count_updated");
        };
    }, []);

    return {
        availablePqrs,
        assignedPqrs,
        summary,

        currentPqrs: currentList.items,
        total: currentList.total,
        hasMore: currentList.hasMore,
        loading: currentList.loading,
        loadingMore: currentList.loadingMore,
        error: currentList.error,
        loadMorePqrs: currentList.loadMore,
        takingPqrId,
        updatingStatusId,
        updatingPriorityId,

        activeView,
        setActiveView,

        statusByPqrId,
        priorityByPqrId,

        selectedChatPqrId,
        selectedChatPqr,
        openPqrChat,
        closePqrChat,

        message,
        messageType,
        openMessage,
        closeMessage,

        loadAgentPqrs,
        handleTakePqr,
        handleStatusChange,
        handleUpdateStatus,
        handlePriorityChange,
        handleUpdatePriority,
    };
};