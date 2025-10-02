export declare class Supplier {
    id: string;
    name: string;
    description: string;
    apiUrl: string;
    apiKey: string;
    apiSecret: string;
    apiConfig: {
        authType: 'bearer' | 'basic' | 'api_key' | 'oauth2';
        headers: Record<string, string>;
        rateLimit: {
            requestsPerMinute: number;
            requestsPerHour: number;
        };
        endpoints: {
            medicines: string;
            inventory: string;
            orders: string;
            stock: string;
        };
    };
    supportedOperations: {
        readInventory: boolean;
        updateInventory: boolean;
        createOrder: boolean;
        trackOrder: boolean;
        getMedicines: boolean;
    };
    isActive: boolean;
    isIntegrated: boolean;
    lastSyncAt: Date;
    syncStatus: {
        lastSync: Date;
        status: 'success' | 'error' | 'pending';
        errorMessage: string;
        recordsSynced: number;
    };
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
