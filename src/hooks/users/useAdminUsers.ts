import { useEffect, useRef, useState } from "react";
import type { AlertColor } from "@mui/material";
import type { User, UserRole } from "../../interfaces/users/user.interface";
import type { BulkUploadResult } from "../../interfaces/users/bulkUpload.interface";
import {
    getAllUsers,
    updateUserRole,
    uploadUsersBulk,
} from "../../services/users/userService";
import { getErrorMessage } from "../../utils/common/getErrorMessage";
import { useDebouncedValue } from "../common/useDebouncedValue";

// Filtros de la tabla de usuarios.
export type UserRoleFilter = "ALL" | UserRole;
export type UserStatusFilter = "ALL" | "ACTIVE" | "INACTIVE";

// Hook que centraliza la lógica de administración de usuarios.
export const useAdminUsers = () => {
    const [users, setUsers] = useState<User[]>([]);

    // Cantidad total de usuarios que cumplen los filtros.
    const [total, setTotal] = useState(0);

    // Página actual de la tabla (la tabla de MUI empieza en 0)
    // y cantidad de usuarios por página.
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // Búsqueda y filtros.
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState<UserRoleFilter>("ALL");
    const [statusFilter, setStatusFilter] = useState<UserStatusFilter>("ALL");

    // Espera a que el usuario deje de escribir antes de buscar.
    const debouncedSearch = useDebouncedValue(searchTerm.trim());

    // Número de la última consulta enviada.
    // Sirve para ignorar respuestas viejas cuando se cambia de página o filtro rápido.
    const requestIdRef = useRef(0);
    const [loading, setLoading] = useState(true);
    const [updatingUserId, setUpdatingUserId] = useState<number | null>(null);

    const [error, setError] = useState("");

    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [selectedRole, setSelectedRole] = useState<UserRole>("USER");
    const [openDialog, setOpenDialog] = useState(false);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<AlertColor>("success");
    const [openMessage, setOpenMessage] = useState(false);

    const [openBulkUploadDialog, setOpenBulkUploadDialog] = useState(false);
    const [bulkUploadFile, setBulkUploadFile] = useState<File | null>(null);
    const [bulkUploadLoading, setBulkUploadLoading] = useState(false);
    const [bulkUploadCompleted, setBulkUploadCompleted] = useState(false);
    const [bulkUploadResult, setBulkUploadResult] =
        useState<BulkUploadResult<User> | null>(null);


    // Muestra mensajes temporales de éxito o error
    const showMessage = (text: string, type: AlertColor = "success") => {
        setMessage(text);
        setMessageType(type);
        setOpenMessage(true);
    };

    // Cierra el mensaje temporal
    const closeMessage = () => {
        setOpenMessage(false);
    };

    // Carga la página actual de usuarios con la búsqueda y los filtros actuales.
    const loadUsers = async (showLoading = true) => {
        const requestId = ++requestIdRef.current;

        try {
            if (showLoading) {
                setLoading(true);
            }

            setError("");

            const data = await getAllUsers({
                search: debouncedSearch || undefined,
                role: roleFilter !== "ALL" ? roleFilter : undefined,
                status: statusFilter !== "ALL" ? statusFilter : undefined,

                // El backend cuenta las páginas desde 1.
                page: page + 1,
                pageSize: rowsPerPage,
            });

            // Si mientras tanto se envió otra consulta, se ignora esta respuesta.
            if (requestId !== requestIdRef.current) {
                return;
            }

            setUsers(data.users);
            setTotal(data.total);
        } catch (error) {
            if (requestId !== requestIdRef.current) {
                return;
            }

            console.error(error);
            setError(
                getErrorMessage(
                    error,
                    "Error al cargar los usuarios. Verifica que el usuario tenga rol ADMIN."
                )
            );
        } finally {
            if (requestId === requestIdRef.current) {
                setLoading(false);
            }
        }
    };

    // Cambia la cantidad de usuarios por página y vuelve a la primera página.
    const changeRowsPerPage = (value: number) => {
        setRowsPerPage(value);
        setPage(0);
    };

    // Cambia el filtro por rol y vuelve a la primera página.
    const changeRoleFilter = (value: UserRoleFilter) => {
        setRoleFilter(value);
        setPage(0);
    };

    // Cambia el filtro por estado y vuelve a la primera página.
    const changeStatusFilter = (value: UserStatusFilter) => {
        setStatusFilter(value);
        setPage(0);
    };

    // Limpia los filtros por rol y estado.
    const clearFilters = () => {
        setRoleFilter("ALL");
        setStatusFilter("ALL");
        setPage(0);
    };

    // Abre el modal para cambiar el rol del usuario seleccionado
    const openChangeRoleDialog = (user: User) => {
        setSelectedUser(user);
        setSelectedRole(user.role);
        setOpenDialog(true);
    };

    // Cierra el modal y limpia el usuario seleccionado
    const closeChangeRoleDialog = () => {
        setSelectedUser(null);
        setSelectedRole("USER");
        setOpenDialog(false);
    };

    // Actualiza el rol seleccionado dentro del modal
    const changeSelectedRole = (role: UserRole) => {
        setSelectedRole(role);
    };

    // Envía al backend el nuevo rol del usuario seleccionado
    const updateRole = async () => {
        if (!selectedUser) return;

        try {
            setUpdatingUserId(selectedUser.id);
            setError("");

            const data = await updateUserRole(selectedUser.id, selectedRole);

            setUsers((prevUsers) =>
                prevUsers.map((user) =>
                    user.id === selectedUser.id
                        ? {
                            ...user,
                            role: data.user.role,
                        }
                        : user
                )
            );

            showMessage("Rol actualizado correctamente.", "success");
            closeChangeRoleDialog();
        } catch (error) {
            console.error(error);
            showMessage("Error al actualizar el rol del usuario.", "error");
        } finally {
            setUpdatingUserId(null);
        }
    };

    // Abre el modal de carga masiva de usuarios
    const openBulkUpload = () => {
        setOpenBulkUploadDialog(true);
    };

    // Cierra el modal de carga masiva y limpia el archivo seleccionado
    const closeBulkUpload = () => {
        setOpenBulkUploadDialog(false);
        setBulkUploadFile(null);
        setBulkUploadResult(null);
        setBulkUploadCompleted(false);
    };

    // Limpia el resultado anterior de la carga masiva
    const clearBulkUploadResult = () => {
        setBulkUploadResult(null);
    };

    // Guarda el archivo Excel seleccionado
    const changeBulkUploadFile = (file: File | null) => {
        setBulkUploadFile(file);
        setBulkUploadResult(null);
        setBulkUploadCompleted(false);
    };

    // Envía el archivo Excel al backend para registrar usuarios
    const uploadBulkUsers = async () => {
        if (!bulkUploadFile) {
            showMessage("Debe seleccionar un archivo Excel.", "warning");
            return;
        }

        try {
            setBulkUploadLoading(true);
            setBulkUploadResult(null);

            const data = await uploadUsersBulk(bulkUploadFile);
            const result = data.result;

            setBulkUploadResult(result);

            if (result.totalErrors > 0) {
                showMessage(
                    result.message ||
                    `El archivo contiene ${result.totalErrors} error(es). No se registraron usuarios.`,
                    "warning"
                );
                return;
            }

            showMessage(
                `Carga masiva exitosa. Usuarios creados: ${result.totalCreated}.`,
                "success"
            );

            // Bloquea el botón para evitar subir el mismo archivo otra vez.
            setBulkUploadCompleted(true);


            await loadUsers(false);
        } catch (error) {
            console.error(error);
            showMessage(getErrorMessage(error), "error");
        } finally {
            setBulkUploadLoading(false);
        }
    };

    // Al terminar de escribir en el buscador, vuelve a la primera página.
    useEffect(() => {
        setPage(0);
    }, [debouncedSearch]);

    useEffect(() => {
        loadUsers(false);
    }, [page, rowsPerPage, debouncedSearch, roleFilter, statusFilter]);

    return {
        users,
        total,
        page,
        rowsPerPage,
        searchTerm,
        debouncedSearch,
        roleFilter,
        statusFilter,
        setPage,
        setSearchTerm,
        changeRowsPerPage,
        changeRoleFilter,
        changeStatusFilter,
        clearFilters,

        loading,
        error,
        updatingUserId,

        selectedUser,
        selectedRole,
        openDialog,

        message,
        messageType,
        openMessage,

        openBulkUploadDialog,
        bulkUploadFile,
        bulkUploadLoading,
        bulkUploadResult,

        loadUsers,
        openChangeRoleDialog,
        closeChangeRoleDialog,
        changeSelectedRole,
        updateRole,

        openBulkUpload,
        closeBulkUpload,
        changeBulkUploadFile,
        uploadBulkUsers,
        clearBulkUploadResult,
        bulkUploadCompleted,

        closeMessage,
    };
};