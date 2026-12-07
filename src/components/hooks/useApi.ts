import {useState, useRef, useCallback} from 'react'

interface FetchResult<T> {
    data: T | null;
    loading: boolean;
    error: any;
    refetch: (arg: any) => Promise<boolean>;
}

/**
 * useFetch Hook (Typed)
 * @template T The expected shape of the returned data array or object
 */
export const useFetch = <T>(fetchFunc: (arg: string | null) => any): FetchResult<T> => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>(null);

    const fetchFuncRef = useRef(fetchFunc);
    fetchFuncRef.current = fetchFunc;

    // The actual fetch logic — no setArg here at all
    const runFetch = useCallback(async (arg: string | null): Promise<boolean> => {
        setLoading(true);
        setError(null);

        console.log('🔄 [useFetch] Starting fetch with arg:', arg)
        console.log('🔄 [useFetch] Current data before fetch:', data)

        try {
            const response = await fetchFuncRef.current(arg);
            console.log('🔄 [useFetch] API response received:', response.data)
            setData(response.data as T);
            console.log('🔄 [useFetch] Data set successfully')
            return true;
        } catch (err: any) {
            setError(err.response?.data || err.message || 'Something went wrong');
            console.error('❌ [useFetch] Fetch failed:', err)
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    const refetch = useCallback(async (newArg: any | null): Promise<boolean> => {
        return await runFetch(newArg);
    }, [runFetch]);

    return { data, loading, error, refetch };
};