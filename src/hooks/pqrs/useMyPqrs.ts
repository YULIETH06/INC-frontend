import { useEffect, useState } from "react";
import type {
  MyPqrsSummary,
  Pqr,
  PqrListFilters,
} from "../../interfaces/pqrs/pqr.interface";
import {
  getMyPqrs,
  getMyPqrsSummary,
  ratePqr,
} from "../../services/pqrs/pqrService";
import {
  getSocket,
  listenPqrUnreadCountUpdated,
} from "../../services/sockets/socketService";
import { getErrorMessage } from "../../utils/common/getErrorMessage";
import type { MessageType } from "../../interfaces/common/message.interface";
import { usePaginatedList } from "../common/usePaginatedList";

// Totales en cero mientras se carga el resumen.
const emptySummary: MyPqrsSummary = {
  total: 0,
  inProgress: 0,
  closed: 0,
  pendingRating: 0,
};

// Hook encargado de manejar las PQR del usuario autenticado.
// Las PQR se cargan por bloques según los filtros recibidos.
export const useMyPqrs = (filters: PqrListFilters) => {
  // Totales mostrados en las tarjetas de resumen.
  const [summary, setSummary] = useState<MyPqrsSummary>(emptySummary);

  // PQR que tiene abierto el formulario de calificación.
  const [ratingPqrId, setRatingPqrId] = useState<number | null>(null);

  // Valor de la calificación seleccionada.
  const [rating, setRating] = useState<number | null>(null);

  // Comentario opcional de la calificación.
  const [ratingComment, setRatingComment] = useState("");

  // Controla el loading del botón de calificar.
  const [ratingLoading, setRatingLoading] = useState(false);

  // Guarda qué PQR tiene abierta la vista del chat.
  const [selectedChatPqrId, setSelectedChatPqrId] = useState<number | null>(
    null
  );

  // Estados para mensajes visuales.
  const [openMessage, setOpenMessage] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<MessageType>("success");

  // Lista de PQR del usuario cargada por bloques con los filtros actuales.
  const {
    items: pqrs,
    setItems: setPqrs,
    total,
    hasMore,
    loading,
    loadingMore,
    error,
    reload: reloadPqrs,
    loadMore: loadMorePqrs,
  } = usePaginatedList<Pqr>({
    fetchPage: async (cursor) => {
      const response = await getMyPqrs({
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
    reloadKey: JSON.stringify(filters),
    errorMessage: "Error al cargar las PQR.",
    onLoadMoreError: (text) => showMessage(text, "error"),
  });

  // Carga los totales de las tarjetas de resumen.
  const loadSummary = async () => {
    try {
      const response = await getMyPqrsSummary();

      setSummary(response.summary);
    } catch (error) {
      console.error(error);
    }
  };

  // Vuelve a cargar la lista desde el inicio y el resumen.
  const loadMyPqrs = () => {
    reloadPqrs();
    loadSummary();
  };

  // Abre el formulario de calificación dentro de la tarjeta.
  const openRatingForm = (pqrId: number) => {
    setRatingPqrId(pqrId);
    setRating(null);
    setRatingComment("");
  };

  // Cierra el formulario de calificación.
  const closeRatingForm = () => {
    if (ratingLoading) return;

    setRatingPqrId(null);
    setRating(null);
    setRatingComment("");
  };

  // Abre la vista de chat de una PQR.
  const openPqrChat = (pqrId: number) => {
    setSelectedChatPqrId(pqrId);

    // Limpia visualmente el contador al abrir el chat.
    setPqrs((currentPqrs) =>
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

  // Cierra la vista de chat y regresa al listado de PQR del usuario.
  const closePqrChat = () => {
    setSelectedChatPqrId(null);
    loadMyPqrs();
  };

  // PQR seleccionada para mostrar en la vista del chat.
  const selectedChatPqr = pqrs.find((pqr) => pqr.id === selectedChatPqrId);

  // Muestra mensajes de éxito, error o advertencia.
  const showMessage = (text: string, type: MessageType) => {
    setMessage(text);
    setMessageType(type);
    setOpenMessage(true);
  };

  // Cierra el snackbar.
  const closeMessage = () => {
    setOpenMessage(false);
  };

  // Envía la calificación al backend.
  const submitRating = async (pqrId: number) => {
    if (!rating) {
      showMessage("Selecciona una calificación antes de enviar.", "warning");
      return;
    }

    try {
      setRatingLoading(true);

      const data =
        ratingComment.trim().length > 0
          ? {
            rating,
            ratingComment: ratingComment.trim(),
          }
          : {
            rating,
          };

      const response = await ratePqr(pqrId, data);

      setPqrs((currentPqrs) =>
        currentPqrs.map((pqr) =>
          pqr.id === pqrId ? response.pqr : pqr
        )
      );

      showMessage(response.message, "success");

      // La PQR calificada sale del contador "Por calificar".
      loadSummary();

      closeRatingForm();
    } catch (error) {
      console.error(error);
      showMessage(getErrorMessage(error), "error");
    } finally {
      setRatingLoading(false);
    }
  };

  // Carga el resumen y escucha actualizaciones del contador de mensajes en tiempo real.
  useEffect(() => {
    loadSummary();

    listenPqrUnreadCountUpdated((data) => {
      setPqrs((currentPqrs) =>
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
    pqrs,
    summary,
    total,
    hasMore,
    loading,
    loadingMore,
    error,
    loadMyPqrs,
    loadMorePqrs,

    ratingPqrId,
    rating,
    ratingComment,
    ratingLoading,

    selectedChatPqrId,
    selectedChatPqr,
    openPqrChat,
    closePqrChat,

    openMessage,
    message,
    messageType,

    setRating,
    setRatingComment,
    openRatingForm,
    closeRatingForm,
    submitRating,
    closeMessage,
  };
};