import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface EventParticipation {
    id: SubmissionId;
    contact: string;
    kind: EventKind;
    name: string;
    timestamp: Timestamp;
    eventName: string;
}
export interface Complaint {
    id: SubmissionId;
    contact: string;
    subject: string;
    name: string;
    description: string;
    timestamp: Timestamp;
}
export type SubmissionId = bigint;
export enum EventKind {
    cultural = "cultural",
    sports = "sports"
}
export interface backendInterface {
    listAllParticipations(): Promise<Array<EventParticipation>>;
    listComplaints(): Promise<Array<Complaint>>;
    listCulturalParticipations(): Promise<Array<EventParticipation>>;
    listSportsParticipations(): Promise<Array<EventParticipation>>;
    submitComplaint(name: string, contact: string, subject: string, description: string): Promise<SubmissionId>;
    submitCulturalParticipation(name: string, contact: string, eventName: string): Promise<SubmissionId>;
    submitSportsParticipation(name: string, contact: string, eventName: string): Promise<SubmissionId>;
}
