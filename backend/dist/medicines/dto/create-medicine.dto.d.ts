export declare class CreateMedicineDto {
    name: string;
    genericName: string;
    brandName?: string;
    category: string;
    subCategory?: string;
    description?: string;
    dosageForm?: string;
    strength?: string;
    manufacturer?: string;
    activeIngredients?: string[];
    sideEffects?: string[];
    contraindications?: string[];
    interactions?: string[];
    prescriptionRequired?: boolean;
    controlledSubstance?: boolean;
    storageConditions?: {
        temperature: string;
        humidity: string;
        light: string;
    };
}
