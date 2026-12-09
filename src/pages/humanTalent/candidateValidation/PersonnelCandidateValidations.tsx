import {
    useNavigate,
} from "react-router-dom";

import {
    Alert,
    Box,
    Typography,
    useTheme,
} from "@mui/material";

import type {
    DataTableColumn,
} from "../../../components/common/DataTable";

import type {
    PersonnelCandidateValidationListItem,
} from "../../../interfaces/humanTalent/candidateValidation/personnelCandidateValidation.interface";

import {
    usePersonnelCandidateValidations,
} from "../../../hooks/humanTalent/candidateValidation/usePersonnelCandidateValidations";

import {
    getTableStyles,
} from "../../../styles/tableStyles";

import {
    getValidationStatusColor,
    getValidationStatusLabel,
} from "../../../utils/humanTalent/personnelCandidateValidationUtils";
import { formatCandidateIdentification } from "../../../utils/humanTalent/personnelRequisitionUtils";

import DataTable from "../../../components/common/DataTable";
import LoadingBox from "../../../components/common/LoadingBox";
import EmptyState from "../../../components/common/EmptyState";
import CustomChip from "../../../components/common/CustomChip";
import ListToolbar from "../../../components/common/ListToolbar";
import IconActionButton from "../../../components/common/IconActionButton";

// Página principal de validación de cargo y postulante.
const PersonnelCandidateValidations = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const tableStyles = getTableStyles(theme);

    const {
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
    } = usePersonnelCandidateValidations();

    // Cambia la página actual.
    const handleChangePage = (
        _event: unknown,
        newPage: number
    ) => {
        setPage(newPage);
    };

    // Cambia la cantidad de registros visibles.
    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        changeRowsPerPage(
            Number(
                event.target.value
            )
        );
    };

    // Navega al proceso de validación del candidato.
    const goToCandidateValidation = (
        candidateId: number
    ) => {
        navigate(
            `/dashboard/human-talent/candidate-validations/${candidateId}`
        );
    };

    // Define las columnas del listado.
    const columns:
        DataTableColumn<PersonnelCandidateValidationListItem>[] =
        [
            {
                id: "number",
                label: "#",

                render: (
                    _candidate,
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
                label: "Postulante",

                render: (
                    candidate
                ) => (
                    <Typography
                        sx={{
                            fontWeight: 700,
                            color:
                                "text.primary",
                        }}
                    >
                        {
                            candidate.name
                        }
                    </Typography>
                ),
            },

            {
                id: "identification",
                label:
                    "Identificación",

                render: (
                    candidate
                ) =>
                    formatCandidateIdentification(
                        candidate.identificationType?.code ||
                        candidate.identificationType?.name,
                        candidate.identificationNumber
                    ),
            },

            {
                id: "position",
                label: "Cargo",

                render: (
                    candidate
                ) =>
                    candidate
                        .requisition
                        .position.name,
            },

            {
                id: "department",
                label: "Área",

                render: (
                    candidate
                ) =>
                    candidate
                        .requisition
                        .department.name,
            },

            {
                id: "requisition",
                label: "Requisición",

                render: (
                    candidate
                ) => (
                    <Typography
                        sx={{
                            fontWeight: 700,
                        }}
                    >
                        {candidate.requisition.id}
                    </Typography>
                ),
            },

            {
                id: "status",
                label: "Estado",

                render: (
                    candidate
                ) => (
                    <CustomChip
                        label={getValidationStatusLabel(
                            candidate.validationStatus
                        )}
                        color={getValidationStatusColor(
                            candidate.validationStatus
                        )}
                        size="small"
                    />
                ),
            },

            {
                id: "action",
                label: "Acción",
                align: "center",

                render: (
                    candidate
                ) => {
                    const canStart =
                        canManageValidation &&
                        candidate.validationStatus ===
                        "SIN_INICIAR";

                    const isTechnicalApprovalPending =
                        candidate.validationStatus ===
                        "EVALUACION_TECNICA_PENDIENTE_APROBACION";

                    // Fase 3 completada como no apto: el proceso termina.
                    const phaseThreeNotSuitable =
                        candidate.validationStatus ===
                        "VALIDACION_COMPLETADA" &&
                        candidate.validation?.isSuitable === false;

                    // Fase 4 confirmada como no apto: el proceso termina.
                    const phaseFourNotSuitable =
                        candidate.validationStatus ===
                        "EVALUACION_TECNICA_COMPLETADA" &&
                        candidate.validation
                            ?.personnelCandidateTechnicalEvaluation
                            ?.isSuitable !== true;

                    // Fase 5 completada: ya no hay más fases.
                    const isCompetencyEvaluationCompleted =
                        candidate.validationStatus ===
                        "EVALUACION_COMPETENCIAS_COMPLETADA";

                    const canContinue =
                        canManageValidation &&
                        candidate.validationStatus !==
                        "SIN_INICIAR" &&
                        !isTechnicalApprovalPending &&
                        !phaseThreeNotSuitable &&
                        !phaseFourNotSuitable &&
                        !isCompetencyEvaluationCompleted;

                    const tooltip =
                        canStart
                            ? "Iniciar validación"
                            : isTechnicalApprovalPending
                                ? "Ver evaluación técnica"
                                : canContinue
                                    ? "Continuar validación"
                                    : "Ver validación";

                    return (
                        <IconActionButton
                            icon={
                                canStart ||
                                    canContinue
                                    ? "play"
                                    : "view"
                            }
                            tooltip={
                                tooltip
                            }
                            onClick={() =>
                                goToCandidateValidation(
                                    candidate.id
                                )
                            }
                            sx={
                                tableStyles.primaryActionButton
                            }
                        />
                    );
                },
            },
        ];

    if (
        loadingCandidates
    ) {
        return (
            <LoadingBox />
        );
    }

    return (
        <Box
            sx={{
                width: "100%",
                minHeight:
                    "100%",
            }}
        >
            {loadError && (
                <Alert
                    severity="error"
                    sx={{
                        marginBottom:
                            "16px",
                    }}
                >
                    {loadError}
                </Alert>
            )}

            {/* Sin candidatos disponibles (sin búsqueda). */}
            {total === 0 &&
                !debouncedSearch ? (
                <EmptyState
                    title="No hay candidatos disponibles"
                    description="Cuando existan candidatos habilitados para validación, aparecerán en este listado."
                />
            ) : (
                <DataTable
                    title="Validación de cargo y postulante"
                    subtitle="Consulta y gestiona los candidatos disponibles para el proceso de validación."
                    actions={
                        <ListToolbar
                            searchValue={
                                searchTerm
                            }
                            onSearchChange={
                                setSearchTerm
                            }
                            searchPlaceholder="Buscar candidato, identificación, cargo o área"
                            searchTooltip="Buscar candidato"
                            onRefresh={
                                loadCandidates
                            }
                            refreshTooltip="Actualizar lista"
                        />
                    }
                    minWidth={900}
                    columns={
                        columns
                    }
                    rows={
                        candidates
                    }
                    totalCount={
                        total
                    }
                    page={
                        page
                    }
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

            {/* Hay búsqueda, pero ningún candidato coincide. */}
            {total === 0 &&
                debouncedSearch && (
                    <Box
                        sx={{
                            marginTop:
                                "16px",
                        }}
                    >
                        <EmptyState
                            title="No se encontraron candidatos"
                            description="Intenta buscar con otro nombre, identificación, cargo o área."
                        />
                    </Box>
                )}
        </Box>
    );
};

export default PersonnelCandidateValidations;