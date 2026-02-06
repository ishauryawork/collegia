"use server";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type AttendanceStatus = "PRESENT" | "ABSENT" | "EXCUSED";

// Define the shape of the data we're fetching so TypeScript knows what to expect
interface AttendanceRecord {
    status: AttendanceStatus;
    subject: {
        id: string;
        code: string;
        name: string;
        credits: number;
    };
}

export async function getStudentAttendance(studentEmail: string = "shaurya.25bcs420@cumail.in") {
    let student;
    try {
        // 1. Fetch User (Simulating Auth)
        student = await prisma.user.findUnique({
            where: { email: studentEmail },
            include: {
                attendance: {
                    include: { subject: true }
                }
            }
        });
    } catch (error) {
        console.error("Database Error, falling back to mock data:", error);
        // Fallback Mock Data
        return {
            overall: 85.5,
            studentName: "Shaurya",
            subjects: [
                {
                    id: "mock1",
                    code: "CS-101",
                    name: "Artificial Intelligence",
                    credits: 4,
                    attended: 24,
                    total: 28,
                    performance: 88,
                    percentage: 85.7,
                    faculty: "Dr. Rakesh Kumar",
                    history: []
                },
                {
                    id: "mock2",
                    code: "CS-102",
                    name: "Data Structures",
                    credits: 3,
                    attended: 18,
                    total: 20,
                    performance: 92,
                    percentage: 90.0,
                    faculty: "Prof. S. Gupta",
                    history: []
                },
                {
                    id: "mock3",
                    code: "HU-101",
                    name: "Soft Skills",
                    credits: 1,
                    attended: 8,
                    total: 12,
                    performance: 75,
                    percentage: 66.6,
                    faculty: "Dr. A. Singh",
                    history: []
                }
            ]
        };
    }

    if (!student) return { overall: 0, subjects: [] };

    // 2. Process Data for Analysis
    const subjectMap = new Map();

    student.attendance.forEach((record: AttendanceRecord) => {
        const subCode = record.subject.code;
        if (!subjectMap.has(subCode)) {
            subjectMap.set(subCode, {
                id: record.subject.id,
                code: record.subject.code,
                name: record.subject.name,
                faculty: "Faculty TBD", // Placeholder until faculty added to DB
                credits: record.subject.credits,
                attended: 0,
                total: 0,
                performance: Math.floor(Math.random() * (100 - 60 + 1)) + 60, // Mock Academic Performance
                history: []
            });
        }

        const sub = subjectMap.get(subCode);
        sub.total += 1;
        if (record.status === "PRESENT" || record.status === "EXCUSED") {
            sub.attended += 1;
            sub.history.push("P");
        } else {
            sub.history.push("A");
        }
    });

    // Calculate Percentages and Overall
    const subjects = Array.from(subjectMap.values()).map((sub) => ({
        ...sub,
        percentage: sub.total > 0 ? (sub.attended / sub.total) * 100 : 0
    }));

    const overallAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
    const overallTotal = subjects.reduce((sum, s) => sum + s.total, 0);
    const overallPercentage = overallTotal > 0 ? (overallAttended / overallTotal) * 100 : 0;

    return {
        overall: overallPercentage,
        studentName: student.name,
        subjects: subjects
    };
}
