import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DiaristaProfile {
    id: Principal;
    bio: string;
    city: string;
    name: string;
    photoUrl: string;
    priceRange: [bigint, bigint];
    availability: Array<Availability>;
    servicesOffered: Array<ServiceType>;
}
export type ServiceType = {
    __kind__: "deepClean";
    deepClean: null;
} | {
    __kind__: "windowCleaning";
    windowCleaning: null;
} | {
    __kind__: "cleaning";
    cleaning: null;
} | {
    __kind__: "other";
    other: string;
} | {
    __kind__: "ironing";
    ironing: null;
} | {
    __kind__: "laundry";
    laundry: null;
};
export interface Availability {
    startTime: bigint;
    endTime: bigint;
    days: Array<bigint>;
}
export interface UserProfile {
    city: string;
    name: string;
    role: Variant_Client_Diarista;
    phone: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_Client_Diarista {
    Client = "Client",
    Diarista = "Diarista"
}
export interface backendInterface {
    adminDeleteDiarista(id: Principal): Promise<void>;
    adminDeleteUserProfile(id: Principal): Promise<void>;
    adminGetAllDiaristas(): Promise<Array<[Principal, DiaristaProfile]>>;
    adminGetAllUserProfiles(): Promise<Array<[Principal, UserProfile]>>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllDiaristas(): Promise<Array<DiaristaProfile>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDiaristaById(id: Principal): Promise<DiaristaProfile | null>;
    getDiaristasByService(service: ServiceType): Promise<Array<DiaristaProfile>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isUserBlocked(by: Principal, check: Principal): Promise<boolean>;
    registerDiarista(profile: DiaristaProfile): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    toggleBlockStatus(other: Principal): Promise<void>;
}
