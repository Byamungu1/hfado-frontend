import { useCallback, useState, createContext, useContext, useRef } from "react";

import { contactInquiryService, produceItemService, produceOrderService, projectService } from "../services";

interface AuthContextType {
    isLoading: boolean,
    counts: {
        produceCounts: number,
        ordersCounts: number,
        activeProjectCounts: number,
        waitingFundingProjects: number,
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
        waitingFundingProjects: number,
        newInquirirsCounts: number

    }>({
        produceCounts: 0,
        ordersCounts: 0,
        activeProjectCounts: 0,
        waitingFundingProjects: 0,
        newInquirirsCounts: 0
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const isLoadingRef = useRef(false);

    const fetchAllCounts = useCallback(async () => {
        if (isLoadingRef.current) return

        try {
            isLoadingRef.current = true
            setIsLoading(true)

            const produce = await produceItemService.getAll();
            const orders = await produceOrderService.getAll();
            const projects = await projectService.getAll();
            const inquiries = await contactInquiryService.getAll();

            console.log('Counts: ', produce)

            const activeProjects = projects.filter((project) => project.status === 'running')
            const waitingFundingProjects = projects.filter((project) => project.status === 'awaiting_funding')

            const newContactInquiries = inquiries.filter((inquiry)=> !inquiry.is_resolved)

            setCounts({
                produceCounts: produce.length,
                ordersCounts: orders.length,
                activeProjectCounts: activeProjects.length,
                waitingFundingProjects: waitingFundingProjects.length,
                newInquirirsCounts: newContactInquiries.length
            })

        } catch (error) {

            console.error('Failed to refresh the dashboard:', error);
        }finally{
            isLoadingRef.current = false
            setIsLoading(false)
        }
    }, []);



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