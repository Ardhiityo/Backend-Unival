import { useState } from 'react';
import { DEFAULT_TABLE_LIMITS } from '@/constants/data-table';

export function useDataTable() {
    const [currentLimit, setCurrentLimit] = useState(DEFAULT_TABLE_LIMITS);
    const [currentPage, setCurrentPage] = useState(1);
    const [, setSearchInput] = useState<null | string>(null);

    function handleSetLimit(limit: number) {
        setCurrentLimit(limit);
        setCurrentPage(1);
    }

    function handleSearchInput(input: string) {
        setSearchInput(input);
        setCurrentPage(1);
    }

    return {
        currentPage,
        currentLimit,
        handleSetLimit,
        setCurrentPage,
        handleSearchInput,
    };
}
