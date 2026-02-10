// Personal Data Module for Nexus AI
// Contains meals, subjects, marks, attendance for AI queries

export const personalData = {
    // Student Profile
    profile: {
        name: "Student",
        studentId: "STU2024",
        grade: "Current Year",
        school: "Your School",
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString()
    },

    // Meal Plans - 4 meals per day
    meals: {
        breakfast: {
            time: "7:00 AM - 8:00 AM",
            options: [
                {
                    name: "Oatmeal",
                    items: ["Rolled oats", "Milk", "Honey", "Banana slices", "Walnuts"],
                    calories: 350,
                    protein: "12g",
                    carbs: "60g",
                    healthy: true,
                    prepTime: "10 mins"
                },
                {
                    name: "Scrambled Eggs",
                    items: ["2 Eggs", "Toast", "Orange juice", "Spinach"],
                    calories: 400,
                    protein: "24g",
                    carbs: "30g",
                    healthy: true,
                    prepTime: "15 mins"
                },
                {
                    name: "Paratha with Curd",
                    items: ["2 Parathas", "Curd", "Pickle", "Tea"],
                    calories: 500,
                    protein: "14g",
                    carbs: "65g",
                    healthy: false,
                    prepTime: "20 mins"
                },
                {
                    name: "Fruit Smoothie Bowl",
                    items: ["Mixed berries", "Greek yogurt", "Granola", "Chia seeds", "Honey"],
                    calories: 320,
                    protein: "18g",
                    carbs: "45g",
                    healthy: true,
                    prepTime: "5 mins"
                },
                {
                    name: "Pancakes",
                    items: ["2 Pancakes", "Maple syrup", "Butter", "Fresh fruits"],
                    calories: 450,
                    protein: "10g",
                    carbs: "70g",
                    healthy: false,
                    prepTime: "20 mins"
                }
            ]
        },
        lunch: {
            time: "12:30 PM - 1:30 PM",
            options: [
                {
                    name: "Rice and Dal",
                    items: ["1 cup Rice", "Lentils (Dal)", "Salad", "Pickle", "Buttermilk"],
                    calories: 450,
                    protein: "18g",
                    carbs: "75g",
                    healthy: true
                },
                {
                    name: "Roti Sabzi",
                    items: ["3 Rotis", "Mixed vegetables", "Curd", "Dal"],
                    calories: 480,
                    protein: "15g",
                    carbs: "68g",
                    healthy: true
                },
                {
                    name: "Chicken Rice",
                    items: ["Grilled chicken", "Rice", "Gravy", "Salad"],
                    calories: 520,
                    protein: "35g",
                    carbs: "55g",
                    healthy: true
                },
                {
                    name: "Pasta",
                    items: ["Pasta", "Tomato sauce", "Vegetables", "Cheese"],
                    calories: 490,
                    protein: "14g",
                    carbs: "72g",
                    healthy: false
                },
                {
                    name: "Biryani",
                    items: ["Vegetable biryani", "Raita", "Boondi"],
                    calories: 600,
                    protein: "12g",
                    carbs: "85g",
                    healthy: false
                }
            ]
        },
        snacks: {
            time: "4:00 PM - 5:00 PM",
            options: [
                {
                    name: "Green Tea & Nuts",
                    items: ["Green tea", "Almonds (10)", "Walnuts (5)", "Roasted chickpeas"],
                    calories: 200,
                    protein: "6g",
                    carbs: "15g",
                    healthy: true
                },
                {
                    name: "Fruit Bowl",
                    items: ["Apple", "Banana", "Orange", "Papaya slices"],
                    calories: 150,
                    protein: "2g",
                    carbs: "38g",
                    healthy: true
                },
                {
                    name: "Sandwich",
                    items: ["2 Bread slices", "Peanut butter", "Banana", "Honey"],
                    calories: 350,
                    protein: "12g",
                    carbs: "45g",
                    healthy: false
                },
                {
                    name: "Cheela",
                    items: ["Besan cheela", "Tomato ketchup", "Green chutney"],
                    calories: 280,
                    protein: "10g",
                    carbs: "35g",
                    healthy: true
                },
                {
                    name: "Samosa",
                    items: ["2 Samosas", "Tamarind chutney"],
                    calories: 400,
                    protein: "8g",
                    carbs: "50g",
                    healthy: false
                }
            ]
        },
        dinner: {
            time: "7:30 PM - 8:30 PM",
            options: [
                {
                    name: "Light Dinner",
                    items: ["Soup (Tomato/Clear)", "2 Rotis", "Grilled paneer", "Salad"],
                    calories: 380,
                    protein: "22g",
                    carbs: "40g",
                    healthy: true
                },
                {
                    name: "Khichdi",
                    items: ["Rice and moong dal khichdi", "Curd", "Pickle", "Ghee"],
                    calories: 420,
                    protein: "16g",
                    carbs: "65g",
                    healthy: true
                },
                {
                    name: "Grilled Fish",
                    items: ["Grilled fish", "Quinoa", "Steamed vegetables", "Lemon"],
                    calories: 450,
                    protein: "32g",
                    carbs: "35g",
                    healthy: true
                },
                {
                    name: "Noodles",
                    items: ["Vegetable noodles", "Soy sauce", "Spring onions"],
                    calories: 380,
                    protein: "10g",
                    carbs: "62g",
                    healthy: false
                },
                {
                    name: "Roti Curd Rice",
                    items: ["2 Rotis", "Curd rice", "Pickle", "Papad"],
                    calories: 480,
                    protein: "14g",
                    carbs: "68g",
                    healthy: false
                }
            ]
        },
        
        dailySchedule: {
            weekday: {
                breakfast: "Oatmeal with banana and walnuts",
                lunch: "Rice and Dal with salad",
                snacks: "Green tea with nuts",
                dinner: "Light dinner with soup"
            },
            weekend: {
                breakfast: "Scrambled eggs with toast",
                lunch: "Special family meal",
                snacks: "Fruit bowl",
                dinner: "Grilled fish with quinoa"
            }
        },
        
        nutritionTips: [
            "Drink 8 glasses of water daily",
            "Include protein in every meal",
            "Eat colorful vegetables",
            "Limit sugar and processed foods",
            "Don't skip breakfast",
            "Have an early dinner (before 8:30 PM)"
        ],

        // Weekly Mess Menu - Complete 7-day menu with 4 meals per day
        weeklyMessMenu: {
            monday: {
                breakfast: {
                    name: "Idli Sambar",
                    items: ["4 Idlis", "Sambar", "Coconut chutney", "Tea/Coffee"],
                    calories: 320,
                    protein: "10g",
                    carbs: "55g",
                    healthy: true
                },
                lunch: {
                    name: "Rice Dal Fry",
                    items: ["1 cup Rice", "Dal Tadka", "Mix veg curry", "Salad", "Buttermilk"],
                    calories: 480,
                    protein: "18g",
                    carbs: "70g",
                    healthy: true
                },
                snacks: {
                    name: "Masala Chai & Biscuits",
                    items: ["Masala chai", "4-5 Biscuits", "Roasted peanuts"],
                    calories: 250,
                    protein: "5g",
                    carbs: "35g",
                    healthy: false
                },
                dinner: {
                    name: "Chapati Paneer",
                    items: ["4 Chapatis", "Paneer curry", "Dal", "Salad"],
                    calories: 520,
                    protein: "22g",
                    carbs: "60g",
                    healthy: true
                }
            },
            tuesday: {
                breakfast: {
                    name: "Poha Jalebi",
                    items: ["Poha", "Jalebi (2 pieces)", "Tea/Coffee"],
                    calories: 380,
                    protein: "8g",
                    carbs: "65g",
                    healthy: false
                },
                lunch: {
                    name: "Rajma Chawal",
                    items: ["1 cup Rice", "Rajma curry", "Pickle", "Salad"],
                    calories: 520,
                    protein: "20g",
                    carbs: "75g",
                    healthy: true
                },
                snacks: {
                    name: "Banana Smoothie",
                    items: ["Banana", "Milk", "Honey", "Oats"],
                    calories: 280,
                    protein: "10g",
                    carbs: "45g",
                    healthy: true
                },
                dinner: {
                    name: "Vegetable Biryani",
                    items: ["Vegetable biryani", "Raita", "Boondi", "Papad"],
                    calories: 550,
                    protein: "14g",
                    carbs: "80g",
                    healthy: false
                }
            },
            wednesday: {
                breakfast: {
                    name: "Upma",
                    items: ["Upma", "Coconut chutney", "Tea/Coffee", "Banana"],
                    calories: 300,
                    protein: "9g",
                    carbs: "50g",
                    healthy: true
                },
                lunch: {
                    name: "Chole Bhature",
                    items: ["2 Bhaturas", "Chole", "Onion salad", "Pickle"],
                    calories: 650,
                    protein: "18g",
                    carbs: "85g",
                    healthy: false
                },
                snacks: {
                    name: "Corn Chaat",
                    items: ["Boiled corn", "Chat masala", "Lemon", "Coriander"],
                    calories: 180,
                    protein: "5g",
                    carbs: "30g",
                    healthy: true
                },
                dinner: {
                    name: "Dal Rice",
                    items: ["1 cup Rice", "Dal Makhani", "Salad", "Gulab jamun (1 piece)"],
                    calories: 480,
                    protein: "16g",
                    carbs: "68g",
                    healthy: true
                }
            },
            thursday: {
                breakfast: {
                    name: "Paratha Curd",
                    items: ["2 Aloo Parathas", "Curd", "Pickle", "Tea"],
                    calories: 520,
                    protein: "14g",
                    carbs: "65g",
                    healthy: false
                },
                lunch: {
                    name: "Khichdi",
                    items: ["Dal Khichdi", "Boiled egg (2)", "Salad", "Pickle"],
                    calories: 450,
                    protein: "20g",
                    carbs: "60g",
                    healthy: true
                },
                snacks: {
                    name: "Fruit Salad",
                    items: ["Apple", "Banana", "Papaya", "Orange", "Honey"],
                    calories: 200,
                    protein: "3g",
                    carbs: "45g",
                    healthy: true
                },
                dinner: {
                    name: "Fish Curry Rice",
                    items: ["1 cup Rice", "Fish curry", "Steamed vegetables", "Salad"],
                    calories: 490,
                    protein: "28g",
                    carbs: "55g",
                    healthy: true
                }
            },
            friday: {
                breakfast: {
                    name: "Dosa",
                    items: ["2 Masala Dosas", "Sambar", "Chutney", "Coffee"],
                    calories: 350,
                    protein: "11g",
                    carbs: "58g",
                    healthy: true
                },
                lunch: {
                    name: "Paneer Butter Masala",
                    items: ["3 Chapatis", "Paneer butter masala", "Jeera rice", "Salad"],
                    calories: 580,
                    protein: "24g",
                    carbs: "62g",
                    healthy: true
                },
                snacks: {
                    name: "Pakora Chai",
                    items: ["Onion pakoras (4)", "Masala chai"],
                    calories: 320,
                    protein: "8g",
                    carbs: "40g",
                    healthy: false
                },
                dinner: {
                    name: "Chicken Rice",
                    items: ["1 cup Rice", "Chicken curry", "Dal", "Salad", "Curd"],
                    calories: 550,
                    protein: "32g",
                    carbs: "58g",
                    healthy: true
                }
            },
            saturday: {
                breakfast: {
                    name: "Bread Omelette",
                    items: ["2 Bread slices", "2 Egg omelette", "Ketchup", "Coffee"],
                    calories: 420,
                    protein: "22g",
                    carbs: "35g",
                    healthy: true
                },
                lunch: {
                    name: "Special Thali",
                    items: ["1 cup Rice", "Dal", "Paneer curry", "Roti", "Salad", "Sweet curd"],
                    calories: 620,
                    protein: "22g",
                    carbs: "75g",
                    healthy: true
                },
                snacks: {
                    name: "Sandwich",
                    items: ["Vegetable sandwich", "Mayonnaise", "Chat masala", "Tea"],
                    calories: 340,
                    protein: "10g",
                    carbs: "45g",
                    healthy: false
                },
                dinner: {
                    name: "Pizza Night",
                    items: ["2 Pizza slices (veg)", "Garlic bread", "Cold drink"],
                    calories: 480,
                    protein: "14g",
                    carbs: "62g",
                    healthy: false
                }
            },
            sunday: {
                breakfast: {
                    name: "Pancakes",
                    items: ["3 Pancakes", "Maple syrup", "Butter", "Fresh fruits", "Coffee"],
                    calories: 450,
                    protein: "12g",
                    carbs: "70g",
                    healthy: false
                },
                lunch: {
                    name: "Chicken Biryani",
                    items: ["Chicken biryani", "Raita", "Mirchi ka salan", "Salad"],
                    calories: 680,
                    protein: "35g",
                    carbs: "75g",
                    healthy: false
                },
                snacks: {
                    name: "French Fries",
                    items: ["Large fries", "Ketchup", "Mayonnaise", "Cold drink"],
                    calories: 380,
                    protein: "4g",
                    carbs: "52g",
                    healthy: false
                },
                dinner: {
                    name: "Light Dinner",
                    items: ["Soup", "2 Chapatis", "Dal", "Steamed vegetables", "Salad"],
                    calories: 380,
                    protein: "18g",
                    carbs: "48g",
                    healthy: true
                }
            }
        }
    },

    // Academic Subjects and Marks
    subjects: {
        core: {
            Mathematics: {
                marks: 92,
                total: 100,
                grade: "A+",
                credits: 4,
                teacher: "Mr. Sharma",
                topics: ["Calculus", "Algebra", "Geometry", "Statistics"],
                performance: "excellent",
                lastTest: "Calculus Final - 95/100",
                improvementAreas: ["Word problems"],
                strength: ["Calculations", "Logic"]
            },
            Physics: {
                marks: 88,
                total: 100,
                grade: "A",
                credits: 4,
                teacher: "Mrs. Patel",
                topics: ["Mechanics", "Thermodynamics", "Optics", "Electronics"],
                performance: "good",
                lastTest: "Thermodynamics Quiz - 90/100",
                improvementAreas: ["Numerical problems"],
                strength: ["Theoretical concepts"]
            },
            Chemistry: {
                marks: 85,
                total: 100,
                grade: "A",
                credits: 4,
                teacher: "Dr. Kumar",
                topics: ["Organic", "Inorganic", "Physical", "Analytical"],
                performance: "good",
                lastTest: "Organic Chemistry - 88/100",
                improvementAreas: ["Organic reactions"],
                strength: ["Periodic trends"]
            }
        },
        
        elective: {
            "Computer Science": {
                marks: 96,
                total: 100,
                grade: "A+",
                credits: 3,
                teacher: "Mr. Singh",
                topics: ["Programming", "Data Structures", "Algorithms", "Web Development"],
                performance: "excellent",
                lastTest: "Data Structures - 98/100",
                improvementAreas: ["Database management"],
                strength: ["Coding", "Problem solving"]
            },
            "English Literature": {
                marks: 90,
                total: 100,
                grade: "A+",
                credits: 3,
                teacher: "Ms. Johnson",
                topics: ["Shakespeare", "Poetry", "Novels", "Essays"],
                performance: "excellent",
                lastTest: "Shakespeare Analysis - 92/100",
                improvementAreas: ["Essay writing"],
                strength: ["Poetry analysis", "Creative writing"]
            }
        },
        
        additional: {
            "Physical Education": {
                marks: 94,
                total: 100,
                grade: "A+",
                credits: 2,
                teacher: "Coach Davis",
                activities: ["Cricket", "Badminton", "Athletics", "Yoga"],
                performance: "excellent",
                lastTest: "Sports Rules - 96/100",
                improvementAreas: ["Team sports"],
                strength: ["Individual sports", "Yoga"]
            },
            "Art & Craft": {
                marks: 88,
                total: 100,
                grade: "A",
                credits: 2,
                teacher: "Mrs. Gupta",
                activities: ["Drawing", "Painting", "Origami", "Craft work"],
                performance: "good",
                lastTest: "Water painting - 90/100",
                improvementAreas: ["Oil painting"],
                strength: ["Sketching", "Origami"]
            }
        },
        
        summary: {
            totalSubjects: 7,
            averageMarks: 90.4,
            totalCredits: 22,
            gpa: 3.9,
            rank: "Top 5%",
            attendancePercentage: 94,
            weakSubjects: ["Chemistry"],
            strongSubjects: ["Computer Science", "Mathematics"],
            subjectsNeedingAttention: ["Chemistry - Organic reactions"],
            recentImprovements: ["Computer Science improved from 92 to 96"],
            goals: ["Maintain 90+ in all subjects", "Improve Chemistry to 90+"]
        }
    },

    // Attendance Records
    attendance: {
        overall: {
            totalDays: 180,
            presentDays: 169,
            absentDays: 11,
            percentage: 93.9,
            onTimeArrivals: 165
        },
        
        byMonth: {
            "January": { present: 22, absent: 1, percentage: 95.7 },
            "February": { present: 20, absent: 2, percentage: 90.9 },
            "March": { present: 23, absent: 0, percentage: 100 },
            "April": { present: 18, absent: 3, percentage: 85.7 },
            "May": { present: 21, absent: 1, percentage: 95.5 },
            "June": { present: 15, absent: 2, percentage: 88.2 },
            "July": { present: 20, absent: 1, percentage: 95.2 },
            "August": { present: 10, absent: 1, percentage: 90.9 }
        },
        
        bySubject: {
            "Mathematics": { present: 165, total: 170, percentage: 97.1 },
            "Physics": { present: 162, total: 170, percentage: 95.3 },
            "Chemistry": { present: 160, total: 170, percentage: 94.1 },
            "Computer Science": { present: 168, total: 170, percentage: 98.8 },
            "English": { present: 165, total: 170, percentage: 97.1 },
            "Physical Education": { present: 155, total: 170, percentage: 91.2 }
        },
        
        reasonsForAbsence: [
            { date: "2024-02-15", reason: "Medical - Fever", type: "Medical" },
            { date: "2024-02-28", reason: "Family function", type: "Personal" },
            { date: "2024-04-10", reason: "Medical - Dental checkup", type: "Medical" },
            { date: "2024-06-20", reason: "Travel", type: "Personal" },
            { date: "2024-08-05", reason: "Medical - Flu", type: "Medical" }
        ],
        
        trends: {
            morningClasses: 95.2,
            afternoonClasses: 92.8,
            labSessions: 98.5,
            theoryClasses: 94.1,
            peakAbsenceMonths: ["February", "April", "June"],
            bestAttendanceMonth: "March"
        }
    }
};

