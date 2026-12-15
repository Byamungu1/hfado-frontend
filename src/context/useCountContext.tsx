import { useCallback, useState, createContext, useContext } from "react";

import { contactInquiryService, produceItemService, produceOrderService, projectService } from "../services";

interface AuthContextType {
    isLoading: boolean,
    counts: {
        produceCounts: number,
        ordersCounts: number,
        activeProjectCounts: number,
        newInquirirsCounts: number
    },
    fetchAllCounts: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const CountContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [counts, setCounts] = useState<{
        produceCounts: number,
        ordersCounts: number,
        activeProjectCounts: number,
        newInquirirsCounts: number

    }>({
        produceCounts: 0,
        ordersCounts: 0,
        activeProjectCounts: 0,
        newInquirirsCounts: 0
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const fetchAllCounts = useCallback(async () => {

        if (isLoading) return

        try {
            const produce = await produceItemService.getAll();
            const orders = await produceOrderService.getAll();
            const projects = await projectService.getAll();
            const inquiries = await contactInquiryService.getAll();

            console.log('Counts: ', produce)

            setCounts({
                produceCounts: produce.length,
                ordersCounts: orders.length,
                activeProjectCounts: projects.length,
                newInquirirsCounts: inquiries.length
            })

        } catch (error) {
            console.error('Failed to refresh the dashboard:', error);
        }
    }, [isLoading]);



    return (
        <AuthContext.Provider value={{
            isLoading,
            counts,
            fetchAllCounts
        }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCountContext = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useGlobalContext must be used inside AuthProvider');
    return context;
};