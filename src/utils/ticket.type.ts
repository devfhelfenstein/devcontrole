
export interface TicketProps {
    id: string,
    name: string,
    description: string,
    customerId: string | null,
    status: string,
    userId: string | null,
    created_at: Date | null;
    updated_at: Date | null;
}