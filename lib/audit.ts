// lib/audit.ts
import { prisma } from "@/lib/prisma"

type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW"

interface AuditLogInput {
    userId: string
    userRole: string
    action: string
    severity?: Severity
    targetType?: string
    targetId?: string
    metadata?: Record<string, unknown>
    ipAddress?: string
    userAgent?: string
}

export async function logAudit(input: AuditLogInput) {
    try {
        await prisma.auditLog.create({
            data: {
                userId: input.userId,
                userRole: input.userRole,
                action: input.action,
                severity: input.severity ?? "LOW",
                targetType: input.targetType,
                targetId: input.targetId,
                metadata: input.metadata ?? undefined,
                ipAddress: input.ipAddress,
                userAgent: input.userAgent,
            },
        })
    } catch (error) {
        // Audit log ไม่ควร throw error ที่ทำให้ main flow พัง
        console.error("[AuditLog] Failed to write:", error)
    }
}