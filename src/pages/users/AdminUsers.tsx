import {
  Alert,
  Box,
  Typography,
  useTheme,
} from "@mui/material";

import type {
  DataTableColumn,
} from "../../components/common/DataTable";

import type {
  User,
} from "../../interfaces/users/user.interface";

import {
  useAdminUsers,
} from "../../hooks/users/useAdminUsers";

import type {
  UserRoleFilter,
  UserStatusFilter,
} from "../../hooks/users/useAdminUsers";

import {
  useChangeUserPassword,
} from "../../hooks/users/useChangeUserPassword";

import {
  useUserPositionAssignment,
} from "../../hooks/users/useUserPositionAssignment";

import {
  useUserAccountActions,
} from "../../hooks/users/useUserAccountActions";

import {
  useAuth,
} from "../../context/AuthContext";

import {
  userRoles,
} from "../../data/userRoles";

import {
  getUserRoleLabel,
} from "../../utils/users/userRoleUtils";

import {
  getUserStatusColor,
  getUserStatusLabel,
} from "../../utils/users/userStatusUtils";

import LoadingBox from "../../components/common/LoadingBox";
import EmptyState from "../../components/common/EmptyState";
import CustomSnackbar from "../../components/common/CustomSnackbar";
import DataTable from "../../components/common/DataTable";
import ListToolbar from "../../components/common/ListToolbar";
import IconActionButton from "../../components/common/IconActionButton";
import ActionButton from "../../components/common/ActionButton";
import BulkUploadDialog from "../../components/common/BulkUploadDialog";
import ClearableSelect from "../../components/common/inputs/ClearableSelect";
import RowActionsMenu from "../../components/common/RowActionsMenu";

import UserRoleChip from "../../components/users/UserRoleChip";
import CustomChip from "../../components/common/CustomChip";
import ConfirmActionDialog from "../../components/common/ConfirmActionDialog";
import ChangeUserEmailDialog from "../../components/users/ChangeUserEmailDialog";
import ChangeUserRoleDialog from "../../components/users/ChangeUserRoleDialog";
import ChangeUserPasswordDialog from "../../components/users/ChangeUserPasswordDialog";
import UserPositionAssignmentDialog from "../../components/users/UserPositionAssignmentDialog";

import {
  filterStyles,
} from "../../styles/filterStyles";

import {
  getTableStyles,
} from "../../styles/tableStyles";

import {
  downloadBulkUsersTemplate,
} from "../../template/users/downloadBulkUsersTemplate";

// Página principal para administrar usuarios.
const AdminUsers = () => {
  const theme = useTheme();

  const tableStyles =
    getTableStyles(theme);

  // Administración general de usuarios.
  const {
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
  } = useAdminUsers();

  // Restablecimiento administrativo de contraseña.
  const {
    selectedPasswordUser,

    openPasswordDialog,

    newPassword,
    confirmPassword,

    loading: passwordLoading,
    formErrors: passwordFormErrors,

    message: passwordMessage,
    messageType: passwordMessageType,
    openMessage: openPasswordMessage,

    openChangePasswordDialog,
    closeChangePasswordDialog,

    handleNewPasswordChange,
    handleConfirmPasswordChange,
    handleChangePassword,

    closeMessage: closePasswordMessage,
  } = useChangeUserPassword();

  // Asignación de cargos.
  const {
    selectedPositionUser,
    openPositionDialog,

    positions,
    loadingPositions,

    currentAssignment,
    assignmentHistory,
    loadingAssignments,
    loadError: positionLoadError,

    selectedPosition,
    positionError,

    savingPosition,
    endingPosition,
    openEndConfirm,

    message: positionMessage,
    messageType: positionMessageType,
    openMessage: openPositionMessage,

    openUserPositionDialog,
    closeUserPositionDialog,
    handlePositionChange,
    handleAssignPosition,

    openEndPositionConfirm,
    closeEndPositionConfirm,
    handleEndPosition,

    closeMessage: closePositionMessage,
  } = useUserPositionAssignment({
    onAssignmentChange: () =>
      loadUsers(false),
  });

  // Activación, desactivación y cambio de correo.
  const {
    statusUser,
    statusAction,
    updatingStatus,

    emailUser,
    newEmail,
    emailErrors,
    updatingEmail,

    message: accountMessage,
    messageType: accountMessageType,
    openMessage: openAccountMessage,

    openStatusConfirm,
    closeStatusConfirm,
    handleConfirmStatus,

    openEmailDialog,
    closeEmailDialog,
    handleNewEmailChange,
    handleSaveEmail,

    closeMessage: closeAccountMessage,
  } = useUserAccountActions({
    onAccountChange: () =>
      loadUsers(false),
  });

  // Usuario autenticado: el ADMIN no puede desactivarse a sí mismo.
  const { user: authenticatedUser } = useAuth();

  // Opciones disponibles para filtrar usuarios por estado.
  const statusFilterOptions = [
    {
      label: "Todos los estados",
      value: "ALL",
    },
    {
      label: getUserStatusLabel(true),
      value: "ACTIVE",
    },
    {
      label: getUserStatusLabel(false),
      value: "INACTIVE",
    },
  ];

  // Opciones disponibles para filtrar usuarios por rol.
  const roleFilterOptions = [
    {
      label: "Todos los roles",
      value: "ALL",
    },
    ...userRoles.map(
      (role) => ({
        label:
          getUserRoleLabel(
            role
          ),
        value: role,
      })
    ),
  ];

  // Cambia la página actual de la tabla.
  const handleChangePage = (
    _event: unknown,
    newPage: number
  ) => {
    setPage(newPage);
  };

  // Cambia la cantidad de registros visibles por página.
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    changeRowsPerPage(
      Number(
        event.target.value
      )
    );
  };

  // Actualiza el filtro por rol.
  const handleRoleFilterChange = (
    value: string
  ) => {
    changeRoleFilter(
      value as UserRoleFilter
    );
  };

  // Actualiza el filtro por estado.
  const handleStatusFilterChange = (
    value: string
  ) => {
    changeStatusFilter(
      value as UserStatusFilter
    );
  };

  // Indica si hay algún filtro aplicado.
  const hasActiveFilters =
    roleFilter !== "ALL" ||
    statusFilter !== "ALL";

  // Define las columnas de la tabla de usuarios.
  const columns:
    DataTableColumn<User>[] = [
      {
        id: "number",
        label: "#",
        render: (
          _user,
          index
        ) => (
          <Typography
            sx={
              tableStyles.rowNumber
            }
          >
            {index + 1}
          </Typography>
        ),
      },
      {
        id: "name",
        label: "Nombre",
        render: (user) => (
          <Typography
            sx={{
              fontWeight: 700,
              color:
                "text.primary",
            }}
          >
            {user.name}
          </Typography>
        ),
      },
      {
        id: "email",
        label: "Correo",
        render: (user) =>
          user.email,
      },
      {
        id: "role",
        label: "Rol",
        render: (user) => (
          <UserRoleChip
            role={user.role}
          />
        ),
      },
      {
        id: "status",
        label: "Estado",
        render: (user) => (
          <CustomChip
            label={getUserStatusLabel(user.isActive)}
            color={getUserStatusColor(user.isActive)}
            size="small"
            variant="outlined"
          />
        ),
      },
      {
        id: "position",
        label: "Cargo",
        render: (user) =>
          user.currentPosition ? (
            <Box>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color:
                    "text.primary",
                }}
              >
                {
                  user.currentPosition
                    .position.name
                }
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {
                  user.currentPosition
                    .position.code
                }
              </Typography>
            </Box>
          ) : (
            <Typography
              variant="body2"
              color="text.secondary"
            >
              Sin cargo
            </Typography>
          ),
      },
      {
        id: "action",
        label: "Acciones",
        align: "center",
        render: (user) => {
          const isInactive =
            user.isActive === false;

          const isOwnUser =
            user.id === authenticatedUser?.id;

          return (
            <RowActionsMenu
              loading={
                updatingUserId ===
                user.id
              }
              sx={
                tableStyles.neutralActionButton
              }
              options={[
                {
                  label: "Cambiar rol",
                  icon: "edit",
                  onClick: () =>
                    openChangeRoleDialog(user),
                },
                {
                  label: "Cambiar correo",
                  icon: "email",
                  onClick: () =>
                    openEmailDialog(user),
                },
                {
                  label: "Asignar cargo",
                  icon: "position",
                  onClick: () =>
                    openUserPositionDialog(user),
                  disabled: isInactive,
                  tooltip: isInactive
                    ? "Activa el usuario para asignarle un cargo"
                    : undefined,
                },
                {
                  label: "Restablecer contraseña",
                  icon: "changePassword",
                  onClick: () =>
                    openChangePasswordDialog(user),
                },
                isInactive
                  ? {
                    label: "Activar usuario",
                    icon: "activateUser",
                    onClick: () =>
                      openStatusConfirm(user),
                  }
                  : {
                    label: "Desactivar usuario",
                    icon: "deactivateUser",
                    onClick: () =>
                      openStatusConfirm(user),
                    disabled: isOwnUser,
                    tooltip: isOwnUser
                      ? "No puedes desactivar tu propio usuario"
                      : undefined,
                    color: "error",
                  },
              ]}
            />
          );
        },
      },
    ];

  if (loading) {
    return <LoadingBox />;
  }

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100%",
      }}
    >
      {error && (
        <Alert
          severity="error"
          sx={{
            marginBottom:
              "16px",
          }}
        >
          {error}
        </Alert>
      )}

      {/* Sin usuarios en todo el sistema (sin búsqueda ni filtros). */}
      {total === 0 &&
        !debouncedSearch &&
        !hasActiveFilters ? (
        <EmptyState
          title="No hay usuarios registrados"
          description="Cuando existan usuarios en el sistema, aparecerán en esta tabla."
        />
      ) : (
        <DataTable
          title="Usuarios registrados"
          subtitle="Administra los usuarios registrados, sus roles y sus cargos dentro del sistema."
          actions={
            <ListToolbar
              searchValue={
                searchTerm
              }
              onSearchChange={
                setSearchTerm
              }
              searchPlaceholder="Buscar nombre, correo o cargo"
              searchTooltip="Buscar usuario"
              filterActive={
                hasActiveFilters
              }
              filterTitle="Filtrar usuarios"
              filterTooltip="Filtrar por rol o estado"
              filterContent={
                <Box
                  sx={
                    filterStyles.filterMenuContent
                  }
                >
                  <ClearableSelect
                    label="Rol"
                    value={
                      roleFilter
                    }
                    options={
                      roleFilterOptions
                    }
                    onChange={
                      handleRoleFilterChange
                    }
                    size="small"
                    minWidth="100%"
                  />

                  <ClearableSelect
                    label="Estado"
                    value={
                      statusFilter
                    }
                    options={
                      statusFilterOptions
                    }
                    onChange={
                      handleStatusFilterChange
                    }
                    size="small"
                    minWidth="100%"
                  />

                  <ActionButton
                    actionType="clear"
                    fullWidth
                    variant="text"
                    onClick={
                      clearFilters
                    }
                    disabled={
                      !hasActiveFilters
                    }
                    sx={
                      filterStyles.clearFilterButton
                    }
                  >
                    Limpiar filtros
                  </ActionButton>
                </Box>
              }
              onRefresh={() =>
                loadUsers()
              }
              actions={
                <IconActionButton
                  icon="upload"
                  tooltip="Carga masiva de usuarios"
                  onClick={
                    openBulkUpload
                  }
                  disabled={
                    bulkUploadLoading
                  }
                />
              }
            />
          }
          minWidth={880}
          columns={columns}
          rows={users}
          totalCount={total}
          page={page}
          rowsPerPage={
            rowsPerPage
          }
          onPageChange={
            handleChangePage
          }
          onRowsPerPageChange={
            handleChangeRowsPerPage
          }
        />
      )}

      {/* Hay búsqueda o filtros, pero ningún usuario coincide. */}
      {total === 0 &&
        (debouncedSearch || hasActiveFilters) && (
          <Box
            sx={{
              marginTop:
                "16px",
            }}
          >
            <EmptyState
              title="No se encontraron usuarios"
              description="Intenta buscar con otro nombre, correo, cargo o rol."
            />
          </Box>
        )}

      {/* Cambio de rol. */}
      <ChangeUserRoleDialog
        open={openDialog}
        selectedUser={
          selectedUser
        }
        selectedRole={
          selectedRole
        }
        updatingUserId={
          updatingUserId
        }
        onClose={
          closeChangeRoleDialog
        }
        onRoleChange={
          changeSelectedRole
        }
        onSave={updateRole}
      />

      {/* Restablecimiento de contraseña. */}
      <ChangeUserPasswordDialog
        open={
          openPasswordDialog
        }
        selectedUser={
          selectedPasswordUser
        }
        newPassword={
          newPassword
        }
        confirmPassword={
          confirmPassword
        }
        errors={
          passwordFormErrors
        }
        loading={
          passwordLoading
        }
        onClose={
          closeChangePasswordDialog
        }
        onNewPasswordChange={
          handleNewPasswordChange
        }
        onConfirmPasswordChange={
          handleConfirmPasswordChange
        }
        onSave={
          handleChangePassword
        }
      />

      {/* Asignación de cargo. */}
      <UserPositionAssignmentDialog
        open={
          openPositionDialog
        }
        selectedUser={
          selectedPositionUser
        }
        positions={positions}
        loadingPositions={
          loadingPositions
        }
        currentAssignment={
          currentAssignment
        }
        assignmentHistory={
          assignmentHistory
        }
        loadingAssignments={
          loadingAssignments
        }
        loadError={
          positionLoadError
        }
        selectedPosition={
          selectedPosition
        }
        positionError={
          positionError
        }
        saving={
          savingPosition
        }
        ending={
          endingPosition
        }
        openEndConfirm={
          openEndConfirm
        }
        onClose={
          closeUserPositionDialog
        }
        onPositionChange={
          handlePositionChange
        }
        onSave={
          handleAssignPosition
        }
        onOpenEndConfirm={
          openEndPositionConfirm
        }
        onCloseEndConfirm={
          closeEndPositionConfirm
        }
        onConfirmEnd={
          handleEndPosition
        }
      />

      {/* Cambio de correo. */}
      <ChangeUserEmailDialog
        open={Boolean(emailUser)}
        selectedUser={emailUser}
        newEmail={newEmail}
        errors={emailErrors}
        loading={updatingEmail}
        onClose={closeEmailDialog}
        onNewEmailChange={
          handleNewEmailChange
        }
        onSave={handleSaveEmail}
      />

      {/* Confirmación de activación o desactivación. */}
      <ConfirmActionDialog
        open={Boolean(statusUser)}
        title={
          statusAction === "deactivate"
            ? "Desactivar usuario"
            : "Activar usuario"
        }
        message={
          <>
            ¿Deseas{" "}
            {statusAction === "deactivate"
              ? "desactivar"
              : "activar"}{" "}
            a{" "}
            <strong>
              {statusUser?.name}
            </strong>
            ?
          </>
        }
        infoContent={
          statusAction === "deactivate"
            ? "No podrá iniciar sesión y su sesión abierta se cerrará en su siguiente acción. Si tiene un cargo, se le retirará y sus aprobaciones pendientes quedarán esperando al próximo ocupante. Su correo quedará libre para un nuevo registro."
            : "Podrá iniciar sesión nuevamente con su correo actual. Si otro usuario activo ya usa ese correo, primero debes cambiárselo. Los cargos no se restauran: si los necesita, asígnalos de nuevo."
        }
        infoSeverity={
          statusAction === "deactivate"
            ? "warning"
            : "info"
        }
        actionType={
          statusAction === "deactivate"
            ? "lock"
            : "unlock"
        }
        confirmText={
          statusAction === "deactivate"
            ? "Desactivar"
            : "Activar"
        }
        loading={updatingStatus}
        loadingText={
          statusAction === "deactivate"
            ? "Desactivando..."
            : "Activando..."
        }
        onClose={closeStatusConfirm}
        onConfirm={handleConfirmStatus}
      />

      {/* Carga masiva. */}
      <BulkUploadDialog
        open={
          openBulkUploadDialog
        }
        title="Carga masiva de usuarios"
        description="Sube un archivo Excel con los usuarios que deseas registrar en el sistema."
        requiredColumns={[
          "nombre",
          "correo",
          "contraseña",
          "rol",
        ]}
        file={
          bulkUploadFile
        }
        loading={
          bulkUploadLoading
        }
        completed={
          bulkUploadCompleted
        }
        result={
          bulkUploadResult
        }
        onClose={
          closeBulkUpload
        }
        onFileChange={
          changeBulkUploadFile
        }
        onUpload={
          uploadBulkUsers
        }
        onClearResult={
          clearBulkUploadResult
        }
        onDownloadTemplate={
          downloadBulkUsersTemplate
        }
      />

      {/* Mensajes de administración general. */}
      <CustomSnackbar
        open={openMessage}
        message={message}
        severity={
          messageType
        }
        onClose={
          closeMessage
        }
      />

      {/* Mensajes de la asignación de cargos. */}
      <CustomSnackbar
        open={
          openPositionMessage
        }
        message={
          positionMessage
        }
        severity={
          positionMessageType
        }
        onClose={
          closePositionMessage
        }
      />

      {/* Mensajes de activación, desactivación y cambio de correo. */}
      <CustomSnackbar
        open={
          openAccountMessage
        }
        message={
          accountMessage
        }
        severity={
          accountMessageType
        }
        onClose={
          closeAccountMessage
        }
      />

      {/* Mensajes del restablecimiento de contraseña. */}
      <CustomSnackbar
        open={
          openPasswordMessage
        }
        message={
          passwordMessage
        }
        severity={
          passwordMessageType
        }
        onClose={
          closePasswordMessage
        }
      />
    </Box>
  );
};

export default AdminUsers;