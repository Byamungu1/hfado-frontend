import {useState, useRef, useCallback} from 'react'

interface FetchResult<T> {
    data: T | null;
    loading: boolean;
    error: any;
    refetch: (arg: any) => Promise<boolean>;
}

interface PostResponse<T> {
    success: boolean;
    data?: T;
    error?: any;
}

interface PostResult<TResponse, TBody> {
    execute: (body: TBody) => Promise<PostResponse<TResponse>>;
    data: TResponse | null;
    loading: boolean;
    error: any;
}

/**
 * useFetch Hook (Typed)
 * @template T The expected shape of the returned data array or object
 */
export const useFetch = <T>(fetchFunc: (arg: string | null) => any): FetchResult<T> => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>(null);


    // The actual fetch logic — no setArg here at all
    const runFetch = useCallback(async (arg: string | null): Promise<boolean> => {
        setLoading(true);
        setError(null);

        console.log('🔄 [useFetch] Starting fetch with arg:', arg)
        console.log('🔄 [useFetch] Current data before fetch:', data)

        try {
            const data = await fetchFunc(arg);
            console.log('🔄 [useFetch] API response received:', data)
            setData(data as T);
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

export const usePost = <TResponse = any, TBody = any>(
    postFunc: (body: TBody) => any
): PostResult<TResponse, TBody> => {
    const [data, setData] = useState<TResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>(null);

    const execute = useCallback(async (body: TBody): Promise<PostResponse<TResponse>> => {
        console.log('🎯 usePost execute called with body:', JSON.stringify(body, null, 2));
        setLoading(true);
        setError(null);
        try {
            console.log('📞 Calling postFunc...');
            const responseData = await postFunc(body);
            console.log('📞 postFunc returned:', responseData);

            setData(responseData as TResponse);

            // Determine if the API response actually represents an error
            const apiError = responseData.error || null;
            const isSuccess = responseData.status == 201 || responseData.status == 200 ||
            responseData !== null;

            console.log('the data from create order', isSuccess)

            console.log('📊 Processing response - apiError:', apiError, 'isSuccess:', isSuccess);

            if (apiError) {
                setError(apiError);
            }

            // Return 'error' explicitly in the returned object!
            return {
                success: isSuccess,
                data: responseData as TResponse,
                error: apiError
            };
        } catch (err) {
            const errorData = err?.response?.data || err.message || 'Submission failed';
            console.error('❌ Error in usePost execute:', errorData);
            console.error('❌ Full error object:', err);
            setError(errorData);
            return { success: false, error: errorData };
        } finally {
            setLoading(false);
        }
    }, [postFunc]);

    return { execute, data, loading, error };
};

interface UpdateResponse<TResponse> {
    success: boolean;
    data?: TResponse;
    error?: any;
}

interface UpdateResult<TResponse, TBody, TId> {
    execute: (body: TBody, id: string, ) => Promise<UpdateResponse<TResponse>>;
    data: TResponse | null;
    loading: boolean;
    error: any;
}

export const useUpdate = <TResponse = any, TBody = any, TId = string>(
    updateFunc: (body: TBody, id: string, ) => any
): UpdateResult<TResponse, TBody, TId> => {
    const [data, setData] = useState<TResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>(null);

    const execute = useCallback(async (body: TBody, id: string, ): Promise<UpdateResponse<TResponse>> => {
        setLoading(true);
        setError(null);
        try {
            // Invokes the API handler passing both arguments down the chain
            const responseData = await updateFunc(body, id);
            setData(responseData as TResponse);

            const status: boolean = responseData.data !== false ? true : false;
            console.log('the result from the update api', responseData);

            return { success: status, data: responseData as TResponse };
        } catch (err: any) {
            const errorData = err?.response?.data || err.message || 'Update failed';
            console.log('the errors in the user update api', errorData);
            setError(errorData);
            return { success: false, error: errorData };
        } finally {
            setLoading(false);
        }
    }, [updateFunc]);

    return { execute, data, loading, error };
};