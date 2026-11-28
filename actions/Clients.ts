'use server'

import isServerAuthenticated from "@/lib/check-server-auth";
import { ClientData } from "@/lib/definitions";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getClients() {
    try {
        //check if authenticated
        const { authenticated, user, isPro } = await isServerAuthenticated();

        if (!authenticated || !user) {
            throw new Error("User not authenticated");
        }

        if (!isPro && user.role !== 'admin') {
            return {
                success: false,
                message: "Access denied. Upgrade to Pro plan to get clients.",
                data: []
            }
        }

        //fetch clients from the database
        const result = await prisma.client.findMany({
            where: { userId: user.id },
            orderBy: { invoices: { _count: 'desc' } },
            include: {
                _count: { select: { invoices: true } }
            }
        });
        if (!result) {
            return {
                success: true,
                message: "No clients found",
                data: []
            }
        }

        return {
            success: true,
            message: "Clients fetched successfully",
            data: result
        }
    } catch (error: any) {
        console.error("Error in getClients:", error.message);
        return {
            success: false,
            message: error.message,
            data: []
        }
    }
}

export async function searchClients(query: string) {
    if (!query || query.trim() === '') {
        return {
            success: true,
            message: "No query provided",
            data: []
        }
    }

    try {
        //check if authenticated
        const { authenticated, user, isPro } = await isServerAuthenticated();

        if (!authenticated || !user) {
            throw new Error("User not authenticated");
        }

        if (!isPro && user.role !== 'admin') {
            return {
                success: false,
                message: "Access denied. Upgrade to Pro plan to search clients.",
                data: null
            }
        }

        //search clients from the database
        const result = await prisma.client.findMany({
            where: {
                userId: user.id,
                OR: [
                    { name: { contains: query.trim(), mode: 'insensitive' } },
                    { email: { contains: query.trim(), mode: 'insensitive' } },
                ]
            }
        });

        if (!result) {
            return {
                success: true,
                message: "No clients found",
                data: null
            }
        }

        return {
            success: true,
            message: "Clients fetched successfully",
            data: result
        }

    } catch (error: any) {
        console.error("Error in searchClients:", error.message);
        return {
            success: false,
            message: error.message,
            data: null
        }
    }
}

export async function addClient(data: ClientData) {
    try {
        //check if authenticated
        const { authenticated, user, isPro } = await isServerAuthenticated();

        if (!authenticated || !user) {
            throw new Error("User not authenticated");
        }

        if (!isPro && user.role !== 'admin') {
            return {
                success: false,
                message: "Access denied. Upgrade to Pro plan to add client.",
                data: null
            }
        }

        //check if client already exists
        const existingClient = await prisma.client.findFirst({
            where: {
                name: data.name,
                email: data.email,
                userId: user.id,
            }
        });

        //if no, save the client data
        if (existingClient) {
            throw new Error("Client with the same name and email already exists");
        }

        const res = await prisma.client.create({
            data: {
                userId: user.id,
                name: data.name,
                email: data.email,
                address: data.address,
                country: data.country,
                phone: data.phone,
                type: data.type,
            }
        });

        if (!res) {
            throw new Error("Failed to add client");
        }

        //clear relevant cache
        revalidatePath('/dashboard/clients');

        return {
            success: true,
            message: "Client added successfully",
            data: res
        }

    } catch (error: any) {
        console.error("Error in addClient:", error.message);
        return {
            success: false,
            message: error.message,
            data: null
        }
    }
}