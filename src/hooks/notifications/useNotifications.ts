import { useCallback, useEffect, useState } from "react";
import type {
    Notification,
    NotificationCategory,
} from "../../interfaces/notifications/notification.interface";
import {
    getNotifications,
    getUnreadNotificationsCount,
    markAllNotificationsAsRead,
    markNotificationAsRead,
} from "../../services/notifications/notificationService";
import {
    listenNewNotification,
    removeNotificationSocketListeners,
} from "../../services/sockets/socketService";
import { usePaginatedList } from "../common/usePaginatedList";

// Maneja la lógica de las notificaciones del usuario autenticado.
// Las notificaciones se cargan por bloques según la pestaña seleccionada.
export const useNotifications = () => {
    // Pestaña activa del menú: todas o solo no leídas.
    const [activeCategory, setActiveCategory] =
        useState<NotificationCategory>("ALL");

    // Cantidad de notificaciones no leídas (número de la campana).
    const [unreadCount, setUnreadCount] = useState(0);

    // Cantidad total de notificaciones, para la pestaña "Todos".
    const [allTotal, setAllTotal] = useState(0);

    // Lista de notificaciones cargada por bloques.
    // Se vuelve a cargar desde el inicio al cambiar de pestaña.
    const {
        items: notifications,
        setItems: setNotifications,
        setTotal,
        hasMore,
        loading,
        loadingMore,
        reload: loadNotifications,
        loadMore: loadMoreNotifications,
    } = usePaginatedList<Notification>({
        fetchPage: async (cursor) => {
            const response = await getNotifications({
                cursor,
                unread: activeCategory === "UNREAD" ? true : undefined,
            });

            // En la pestaña "Todos", el total sirve para su contador.
            if (activeCategory === "ALL") {
                setAllTotal(response.total);
            }

            return {
                items: response.notifications,
                total: response.total,
                hasMore: response.hasMore,
                nextCursor: response.nextCursor,
            };
        },
        reloadKey: activeCategory,
        errorMessage: "Error al cargar las notificaciones.",
    });

    // Carga la cantidad de notificaciones no leídas.
    const loadUnreadCount = useCallback(async () => {
        try {
            const response = await getUnreadNotificationsCount();

            setUnreadCount(response.count);
        } catch (error) {
            console.error("Error al cargar el contador de notificaciones:", error);
        }
    }, []);

    // Marca una notificación como leída.
    const handleMarkAsRead = async (notificationId: number) => {
        const notification = notifications.find(
            (item) => item.id === notificationId
        );

        try {
            await markNotificationAsRead(notificationId);

            if (activeCategory === "UNREAD") {
                // En "No leídas", la notificación leída sale de la lista.
                setNotifications((prevNotifications) =>
                    prevNotifications.filter(
                        (item) => item.id !== notificationId
                    )
                );

                setTotal((prevTotal) => Math.max(prevTotal - 1, 0));
            } else {
                setNotifications((prevNotifications) =>
                    prevNotifications.map((item) =>
                        item.id === notificationId
                            ? { ...item, isRead: true }
                            : item
                    )
                );
            }

            if (notification && !notification.isRead) {
                setUnreadCount((prevCount) => Math.max(prevCount - 1, 0));
            }
        } catch (error) {
            console.error("Error al marcar la notificación como leída:", error);
        }
    };

    // Marca todas las notificaciones como leídas.
    const handleMarkAllAsRead = async () => {
        try {
            await markAllNotificationsAsRead();

            setUnreadCount(0);

            if (activeCategory === "UNREAD") {
                // En "No leídas" ya no queda ninguna: se recarga la lista vacía.
                loadNotifications();
            } else {
                setNotifications((prevNotifications) =>
                    prevNotifications.map((notification) => ({
                        ...notification,
                        isRead: true,
                    }))
                );
            }
        } catch (error) {
            console.error("Error al marcar todas las notificaciones como leídas:", error);
        }
    };

    // Carga el contador de no leídas al iniciar.
    // La lista se carga sola desde usePaginatedList.
    useEffect(() => {
        loadUnreadCount();
    }, [loadUnreadCount]);

    useEffect(() => {
        // Escucha nuevas notificaciones enviadas por Socket.IO.
        // La nueva notificación entra al inicio de la lista en las dos pestañas,
        // porque siempre llega sin leer.
        listenNewNotification((notification) => {
            setNotifications((prevNotifications) => [
                notification,
                ...prevNotifications,
            ]);

            setTotal((prevTotal) => prevTotal + 1);
            setAllTotal((prevTotal) => prevTotal + 1);

            if (!notification.isRead) {
                setUnreadCount((prevCount) => prevCount + 1);
            }
        });

        // Limpia el listener para evitar notificaciones duplicadas.
        return () => {
            removeNotificationSocketListeners();
        };
    }, []);

    return {
        notifications,
        unreadCount,
        allTotal,
        activeCategory,
        setActiveCategory,
        hasMore,
        loading,
        loadingMore,
        loadNotifications,
        loadMoreNotifications,
        loadUnreadCount,
        handleMarkAsRead,
        handleMarkAllAsRead,
    };
};