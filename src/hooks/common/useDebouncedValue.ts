import { useEffect, useState } from "react";

// Devuelve el valor solo cuando deja de cambiar durante el tiempo indicado.
// Se usa en los buscadores para no consultar el backend con cada letra.
export const useDebouncedValue = <T,>(
    value: T,
    delay = 400
): T => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Si el valor cambia antes de tiempo, se cancela la espera anterior.
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
};