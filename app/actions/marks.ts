"use server";

export async function getStudentMarks() {
    // Mock Delay to simulate DB
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
        student: {
            name: "Shaurya",
            id: "25BCS-420",
            course: "B.E. CSE"
        },
        semesters: [
            {
                id: "sem5",
                name: "Semester 5",
                current: true,
                sgpa: 9.2,
                subjects: [
                    {
                        code: "CS-301",
                        name: "Artificial Intelligence",
                        credits: 4,
                        components: [
                            { name: "MST-1", scored: 18, max: 20 },
                            { name: "MST-2", scored: 19, max: 20 },
                            { name: "Internals", scored: 9, max: 10 },
                            { name: "End Sem", scored: 42, max: 50 }
                        ],
                        total: 88,
                        grade: "A+"
                    },
                    {
                        code: "CS-302",
                        name: "Computer Networks",
                        credits: 4,
                        components: [
                            { name: "MST-1", scored: 15, max: 20 },
                            { name: "MST-2", scored: 17, max: 20 },
                            { name: "Internals", scored: 8, max: 10 },
                            { name: "End Sem", scored: 38, max: 50 }
                        ],
                        total: 78,
                        grade: "A"
                    },
                    {
                        code: "CS-303",
                        name: "Software Engineering",
                        credits: 3,
                        components: [
                            { name: "MST-1", scored: 19, max: 20 },
                            { name: "MST-2", scored: 20, max: 20 },
                            { name: "Internals", scored: 10, max: 10 },
                            { name: "End Sem", scored: 45, max: 50 }
                        ],
                        total: 94,
                        grade: "O"
                    },
                    {
                        code: "HU-301",
                        name: "Technical Comm.",
                        credits: 2,
                        components: [
                            { name: "MST-1", scored: 12, max: 20 },
                            { name: "MST-2", scored: 14, max: 20 },
                            { name: "Internals", scored: 7, max: 10 },
                            { name: "End Sem", scored: 35, max: 50 }
                        ],
                        total: 68,
                        grade: "B+"
                    },
                    {
                        code: "CS-304",
                        name: "Analysis of Algorithms",
                        credits: 4,
                        components: [
                            { name: "MST-1", scored: 14, max: 20 },
                            { name: "MST-2", scored: 16, max: 20 },
                            { name: "Internals", scored: 8, max: 10 },
                            { name: "End Sem", scored: 40, max: 50 }
                        ],
                        total: 78,
                        grade: "A"
                    }
                ]
            },
            {
                id: "sem4",
                name: "Semester 4",
                current: false,
                sgpa: 8.8,
                subjects: [
                    {
                        code: "CS-201",
                        name: "Operating Systems",
                        credits: 4,
                        components: [],
                        total: 85,
                        grade: "A"
                    },
                    {
                        code: "CS-202",
                        name: "DBMS",
                        credits: 4,
                        components: [],
                        total: 90,
                        grade: "O"
                    }
                ]
            }
        ]
    };
}
