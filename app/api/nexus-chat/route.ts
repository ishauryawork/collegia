import { NextRequest, NextResponse } from 'next/server';
import { personalData } from '../../../lib/ai/personal-data';

interface MealOption {
    name: string;
    items: string[];
    calories: number;
    protein: string;
    carbs: string;
    healthy: boolean;
    prepTime?: string;
}

interface SubjectData {
    marks: number;
    total: number;
    grade: string;
    teacher: string;
    topics?: string[];
    performance: string;
    lastTest: string;
    improvementAreas: string[];
    strength: string[];
    credits?: number;
    activities?: string[];
}

interface AbsenceRecord {
    date: string;
    reason: string;
    type: string;
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { message, conversationHistory = [] } = body;
        
        if (!message || typeof message !== 'string') {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }
        
        const lowerMessage = message.toLowerCase();
        const response = generatePersonalizedResponse(lowerMessage, conversationHistory);
        
        return NextResponse.json({ success: true, response, timestamp: new Date().toISOString() });
        
    } catch (error) {
        console.error('AI Chat error:', error);
        return NextResponse.json({ error: 'Failed to process message' }, { status: 500 });
    }
}

function generatePersonalizedResponse(query: string, history: any[]): string {
    if (query.includes('breakfast') || query.includes('morning meal')) return generateBreakfastResponse();
    if (query.includes('lunch') || query.includes('midday meal')) return generateLunchResponse();
    if (query.includes('dinner') || query.includes('evening meal')) return generateDinnerResponse();
    if (query.includes('snacks')) return generateSnacksResponse();
    if (query.includes('meal plan') || query.includes('what should i eat')) return generateDailyMealPlan();
    if (query.includes('nutrition') || query.includes('healthy')) return generateNutritionTips();
    
    if (query.includes('mess menu') || query.includes('mess') || query.includes('weekly food')) return generateWeeklyMessMenu();
    if (query.includes('monday') && (query.includes('mess') || query.includes('food'))) return generateDayMessMenu('monday');
    if (query.includes('tuesday') && (query.includes('mess') || query.includes('food'))) return generateDayMessMenu('tuesday');
    if (query.includes('wednesday') && (query.includes('mess') || query.includes('food'))) return generateDayMessMenu('wednesday');
    if (query.includes('thursday') && (query.includes('mess') || query.includes('food'))) return generateDayMessMenu('thursday');
    if (query.includes('friday') && (query.includes('mess') || query.includes('food'))) return generateDayMessMenu('friday');
    if (query.includes('saturday') && (query.includes('mess') || query.includes('food'))) return generateDayMessMenu('saturday');
    if (query.includes('sunday') && (query.includes('mess') || query.includes('food'))) return generateDayMessMenu('sunday');
    
    if (query.includes('academic summary') || query.includes('overall performance')) return generateAcademicSummary();
    if (query.includes('all subjects') || query.includes('grades')) return generateAllSubjectsList();
    if (query.includes('best subjects') || query.includes('top subjects')) return generateBestSubjects();
    if (query.includes('weak subjects') || query.includes('need improvement')) return generateWeakSubjects();
    if (query.includes('mathematics') || query.includes('math')) return generateSubjectDetail('Mathematics');
    if (query.includes('physics')) return generateSubjectDetail('Physics');
    if (query.includes('chemistry')) return generateSubjectDetail('Chemistry');
    if (query.includes('computer science') || query.includes('coding')) return generateSubjectDetail('Computer Science');
    if (query.includes('english')) return generateSubjectDetail('English Literature');
    if (query.includes('gpa') || query.includes('average')) return generateGPAInfo();
    
    if (query.includes('attendance') && (query.includes('record') || query.includes('overall'))) return generateAttendanceOverview();
    if (query.includes('attendance') && query.includes('month')) return generateMonthlyAttendance();
    if (query.includes('absent') || query.includes('absence')) return generateAbsenceRecord();
    
    if (query.includes('daily schedule') || query.includes('day routine')) return generateDailySchedule();
    if (query.includes('weekday') || query.includes('school day')) return generateWeekdayRoutine();
    if (query.includes('weekend')) return generateWeekendRoutine();
    if (query.includes('study') || query.includes('homework')) return generateStudySchedule();
    
    if (query.includes('improve') && (query.includes('academics') || query.includes('grades'))) return generateAcademicImprovement();
    if (query.includes('complete improvement')) return generateCompleteImprovement();
    
    return generateDefaultResponse(query);
}

function generateBreakfastResponse(): string {
    const meals = personalData.meals.breakfast.options;
    return `Breakfast Options (${personalData.meals.breakfast.time}):

${meals.map((meal: MealOption, index: number) => {
    const emoji = meal.healthy ? 'YES' : 'WARNING';
    return `${emoji} ${index + 1}. ${meal.name}
   Items: ${meal.items.join(', ')}
   Calories: ${meal.calories} | Protein: ${meal.protein} | Carbs: ${meal.carbs}
   Prep Time: ${meal.prepTime}
`;
}).join('\n')}

Recommendation: ${meals[0].name} (healthy and quick!)`;
}

function generateLunchResponse(): string {
    const meals = personalData.meals.lunch.options;
    return `Lunch Options (${personalData.meals.lunch.time}):

${meals.map((meal: MealOption, index: number) => {
    const emoji = meal.healthy ? 'YES' : 'WARNING';
    return `${emoji} ${index + 1}. ${meal.name}
   Items: ${meal.items.join(', ')}
   Calories: ${meal.calories} | Protein: ${meal.protein} | Carbs: ${meal.carbs}
`;
}).join('\n')}

Recommendation: ${meals[0].name} (balanced and nutritious!)`;
}

function generateSnacksResponse(): string {
    const meals = personalData.meals.snacks.options;
    return `Snack Options (${personalData.meals.snacks.time}):

${meals.map((meal: MealOption, index: number) => {
    const emoji = meal.healthy ? 'YES' : 'WARNING';
    return `${emoji} ${index + 1}. ${meal.name}
   Items: ${meal.items.join(', ')}
   Calories: ${meal.calories} | Protein: ${meal.protein} | Carbs: ${meal.carbs}
`;
}).join('\n')}

Healthy Choice: ${meals[0].name} (energy-boosting!)`;
}

function generateDinnerResponse(): string {
    const meals = personalData.meals.dinner.options;
    return `Dinner Options (${personalData.meals.dinner.time}):

${meals.map((meal: MealOption, index: number) => {
    const emoji = meal.healthy ? 'YES' : 'WARNING';
    return `${emoji} ${index + 1}. ${meal.name}
   Items: ${meal.items.join(', ')}
   Calories: ${meal.calories} | Protein: ${meal.protein} | Carbs: ${meal.carbs}
`;
}).join('\n')}

Recommendation: ${meals[0].name} (light and easy to digest!)`;
}

function generateDailyMealPlan(): string {
    const schedule = personalData.meals.dailySchedule;
    const tips = personalData.meals.nutritionTips;
    return `Your Daily Meal Plan:

Weekday Routine:
- Breakfast: ${schedule.weekday.breakfast}
- Lunch: ${schedule.weekday.lunch}
- Snacks: ${schedule.weekday.snacks}
- Dinner: ${schedule.weekday.dinner}

Weekend Routine:
- Breakfast: ${schedule.weekend.breakfast}
- Lunch: ${schedule.weekend.lunch}
- Snacks: ${schedule.weekend.snacks}
- Dinner: ${schedule.weekend.dinner}

Nutrition Tips:
${tips.map((tip: string) => `- ${tip}`).join('\n')}

Daily Total: ~1,430 calories`;
}

function generateNutritionTips(): string {
    const tips = personalData.meals.nutritionTips;
    return `Nutrition & Health Tips:

${tips.map((tip: string, index: number) => `${index + 1}. ${tip}`).join('\n')}

Goal: Maintain a balanced diet for optimal energy and focus!`;
}

function generateWeeklyMessMenu(): string {
    const weeklyMenu = personalData.meals.weeklyMessMenu;
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    return `Weekly Mess Menu - Complete 7 Days

${days.map((day, index) => {
    const dayMenu = weeklyMenu[day as keyof typeof weeklyMenu];
    const totalCalories = dayMenu.breakfast.calories + dayMenu.lunch.calories + dayMenu.snacks.calories + dayMenu.dinner.calories;
    const healthyMeals = [dayMenu.breakfast, dayMenu.lunch, dayMenu.snacks, dayMenu.dinner].filter(m => m.healthy).length;
    
    return `${dayNames[index].toUpperCase()}
Breakfast: ${dayMenu.breakfast.name}
   Items: ${dayMenu.breakfast.items.join(', ')}
   Calories: ${dayMenu.breakfast.calories}

Lunch: ${dayMenu.lunch.name}
   Items: ${dayMenu.lunch.items.join(', ')}
   Calories: ${dayMenu.lunch.calories}

Dinner: ${dayMenu.dinner.name}
   Items: ${dayMenu.dinner.items.join(', ')}
   Calories: ${dayMenu.dinner.calories}

Snacks: ${dayMenu.snacks.name}
   Items: ${dayMenu.snacks.items.join(', ')}
   Calories: ${dayMenu.snacks.calories}

Daily Summary: ${totalCalories} calories | ${healthyMeals}/4 healthy meals
`;
}).join('\n')}

Ask for specific days: "What's for lunch on Monday?"`;
}

function generateDayMessMenu(day: string): string {
    const weeklyMenu = personalData.meals.weeklyMessMenu;
    const dayData = weeklyMenu[day as keyof typeof weeklyMenu];
    
    if (!dayData) {
        return `Sorry, I don't have menu data for ${day}. Please ask about Monday through Sunday!`;
    }
    
    const totalCalories = dayData.breakfast.calories + dayData.lunch.calories + dayData.snacks.calories + dayData.dinner.calories;
    const healthyMeals = [dayData.breakfast, dayData.lunch, dayData.snacks, dayData.dinner].filter(m => m.healthy).length;
    const dayName = day.charAt(0).toUpperCase() + day.slice(1);
    
    return `${dayName}'s Mess Menu

Breakfast: ${dayData.breakfast.name}
   Items: ${dayData.breakfast.items.join(', ')}
   Calories: ${dayData.breakfast.calories}
   ${dayData.breakfast.healthy ? 'Healthy choice!' : 'Treat in moderation'}

Lunch: ${dayData.lunch.name}
   Items: ${dayData.lunch.items.join(', ')}
   Calories: ${dayData.lunch.calories}
   ${dayData.lunch.healthy ? 'Healthy choice!' : 'Treat in moderation'}

Snacks: ${dayData.snacks.name}
   Items: ${dayData.snacks.items.join(', ')}
   Calories: ${dayData.snacks.calories}
   ${dayData.snacks.healthy ? 'Healthy choice!' : 'Treat in moderation'}

Dinner: ${dayData.dinner.name}
   Items: ${dayData.dinner.items.join(', ')}
   Calories: ${dayData.dinner.calories}
   ${dayData.dinner.healthy ? 'Healthy choice!' : 'Treat in moderation'}

Daily Summary:
   Total Calories: ${totalCalories}
   Healthy Meals: ${healthyMeals}/4
   ${healthyMeals >= 3 ? 'Great day for healthy eating!' : 'Try to balance with healthier options tomorrow!'}`;
}

function generateAcademicSummary(): string {
    const summary = personalData.subjects.summary;
    return `Complete Personal Summary:

Academic:
- Average Marks: ${summary.averageMarks}%
- GPA: ${summary.gpa}
- Rank: ${summary.rank}
- Total Credits: ${summary.totalCredits}

Strongest Subjects:
${summary.strongSubjects.map((subject: string) => `- ${subject}`).join('\n')}

Areas Needing Attention:
${summary.subjectsNeedingAttention.map((area: string) => `- ${area}`).join('\n')}

Attendance: ${summary.attendancePercentage}%

Goals:
${summary.goals.map((goal: string) => `- ${goal}`).join('\n')}

Keep up the excellent work!`;
}

function generateAllSubjectsList(): string {
    const allSubjects: Record<string, SubjectData> = {
        ...personalData.subjects.core,
        ...personalData.subjects.elective,
        ...personalData.subjects.additional
    };
    
    return `All Subjects with Marks:

${Object.entries(allSubjects).map(([name, data]) => {
    return `${name}: ${data.marks}/${data.total} (${data.grade})
   Teacher: ${data.teacher}
   Topics: ${(data.topics || []).join(', ')}
`;
}).join('\n')}

Overall Average: ${personalData.subjects.summary.averageMarks}%
Total Subjects: ${personalData.subjects.summary.totalSubjects}`;
}

function generateBestSubjects(): string {
    const allSubjects: Record<string, SubjectData> = {
        ...personalData.subjects.core,
        ...personalData.subjects.elective,
        ...personalData.subjects.additional
    };
    
    const sortedSubjects = Object.entries(allSubjects)
        .sort((a, b) => (b[1] as SubjectData).marks - (a[1] as SubjectData).marks)
        .slice(0, 4);
    
    return `Your Top Performing Subjects:

${sortedSubjects.map(([name, data], index: number) => {
    const medal = index === 0 ? 'First' : index === 1 ? 'Second' : index === 2 ? 'Third' : 'Fourth';
    return `${medal}: ${name}: ${data.marks}/${data.total} (${data.grade})
   Teacher: ${data.teacher}
   Strengths: ${data.strength.join(', ')}
`;
}).join('\n')}

Keep excelling in these subjects!`;
}

function generateWeakSubjects(): string {
    const allSubjects: Record<string, SubjectData> = {
        ...personalData.subjects.core,
        ...personalData.subjects.elective,
        ...personalData.subjects.additional
    };
    
    const weakSubjects = Object.entries(allSubjects)
        .filter(([, data]) => (data as SubjectData).marks < 90)
        .sort((a, b) => (a[1] as SubjectData).marks - (b[1] as SubjectData).marks);
    
    if (weakSubjects.length === 0) {
        return `Great news! All your subjects are performing well (90% or above)!`;
    }
    
    return `Subjects Needing Improvement:

${weakSubjects.map(([name, data]) => {
    return `${name}: ${data.marks}/${data.total} (${data.grade})
   Teacher: ${data.teacher}
   Areas to Focus:
${data.improvementAreas.map((area: string) => `   - ${area}`).join('\n')}
   Strengths: ${data.strength.join(', ')}
`;
}).join('\n')}

Tips to Improve:
- Spend extra time on ${weakSubjects[0][0]}
- Ask ${weakSubjects[0][1].teacher} for additional resources

Target: Bring these subjects to 90% or above!`;
}

function generateSubjectDetail(subjectName: string): string {
    const allSubjects: Record<string, SubjectData> = {
        ...personalData.subjects.core,
        ...personalData.subjects.elective,
        ...personalData.subjects.additional
    };
    
    const subject = allSubjects[subjectName];
    
    if (!subject) {
        return `${subjectName}: No specific data available. Try asking about Mathematics, Physics, Chemistry, Computer Science, English, PE, or Art!`;
    }
    
    return `${subjectName}

Performance:
- Marks: ${subject.marks}/${subject.total} (${subject.grade})
- Teacher: ${subject.teacher}
- Status: ${subject.performance.charAt(0).toUpperCase() + subject.performance.slice(1)}

Topics Covered:
${(subject.topics || []).map((topic: string) => `- ${topic}`).join('\n')}

Last Test: ${subject.lastTest}

Strengths:
${subject.strength.map((strength: string) => `- ${strength}`).join('\n')}

Areas for Improvement:
${subject.improvementAreas.map((area: string) => `- ${area}`).join('\n')}

Target: Maintain or improve your ${subject.grade} performance!`;
}

function generateGPAInfo(): string {
    const summary = personalData.subjects.summary;
    return `Academic Statistics:

Overall Performance:
- Average Marks: ${summary.averageMarks}%
- GPA: ${summary.gpa} out of 4.0
- Rank: ${summary.rank}
- Total Credits: ${summary.totalCredits}
- Subjects: ${summary.totalSubjects}

Keep up the excellent work!`;
}

function generateAttendanceOverview(): string {
    const attendance = personalData.attendance.overall;
    return `Your Attendance Record:

Overall Statistics:
- Total Days: ${attendance.totalDays}
- Present: ${attendance.presentDays}
- Absent: ${attendance.absentDays}
- Attendance Rate: ${attendance.percentage}%
- On-Time Arrivals: ${attendance.onTimeArrivals}

Target: ${100 - attendance.percentage}% more days to reach 100%!`;
}

function generateMonthlyAttendance(): string {
    const monthly = personalData.attendance.byMonth;
    return `Monthly Attendance Breakdown:

${Object.entries(monthly).map(([month, data]: [string, any]) => {
    const emoji = data.percentage >= 95 ? 'BEST' : data.percentage >= 90 ? 'GOOD' : 'NEEDS WORK';
    return `${emoji} ${month}: ${data.present}/${data.present + data.absent} days (${data.percentage}%)
`;
}).join('\n')}

Best Month: ${personalData.attendance.trends.bestAttendanceMonth}`;
}

function generateAbsenceRecord(): string {
    const absences = personalData.attendance.reasonsForAbsence;
    return `Your Absence Record:

${absences.map((absence: AbsenceRecord, index: number) => {
    return `${index + 1}. ${absence.date}: ${absence.reason} (${absence.type})
`;
}).join('\n')}

Summary:
- Medical: ${absences.filter((a: AbsenceRecord) => a.type === 'Medical').length} days
- Personal: ${absences.filter((a: AbsenceRecord) => a.type === 'Personal').length} days
- Total Absences: ${absences.length} days

Target: Zero absences next month!`;
}

function generateDailySchedule(): string {
    const schedule = personalData.meals.dailySchedule;
    return `Your Daily Schedule:

Weekday Routine:
- 6:00 AM - Wake up & freshen up
- 6:30 AM - Exercise/Yoga (30 mins)
- 7:00 AM - Breakfast: ${schedule.weekday.breakfast}
- 8:30 AM - School starts
- 3:30 PM - School ends
- 4:00 PM - ${schedule.weekday.snacks}
- 4:30 PM - 6:00 PM: Homework & self-study
- 7:30 PM - ${schedule.weekday.dinner}
- 10:00 PM - Sleep

Weekend Routine:
- 7:00 AM - Wake up
- 8:00 AM - ${schedule.weekend.breakfast}
- 10:00 AM - Sports/outdoor activity
- 1:00 PM - ${schedule.weekend.lunch}
- 7:00 PM - ${schedule.weekend.dinner}
- 10:30 PM - Sleep

Consistency is key!`;
}

function generateWeekdayRoutine(): string {
    const weekday = personalData.meals.dailySchedule.weekday;
    return `Your Weekday Routine:

Time Schedule:
- 6:00 AM - Wake up
- 6:30 AM - Exercise/Yoga (30 mins)
- 7:00 AM - Breakfast: ${weekday.breakfast}
- 8:30 AM - 3:30 PM - School
- 4:00 PM - Snacks: ${weekday.snacks}
- 4:30 PM - 6:00 PM - Homework
- 7:30 PM - Dinner: ${weekday.dinner}
- 8:00 PM - Self-study
- 10:00 PM - Sleep

Stay consistent!`;
}

function generateWeekendRoutine(): string {
    const weekend = personalData.meals.dailySchedule.weekend;
    return `Your Weekend Routine:

Time Schedule:
- 7:00 AM - Wake up
- 8:00 AM - Breakfast: ${weekend.breakfast}
- 10:00 AM - Sports/outdoor activity
- 1:00 PM - Lunch: ${weekend.lunch}
- 4:00 PM - Hobby projects
- 7:00 PM - Dinner: ${weekend.dinner}
- 10:30 PM - Sleep

Enjoy your weekends!`;
}

function generateStudySchedule(): string {
    return `Your Study Schedule:

Daily Study Time:
- After School: 4:30 PM - 6:00 PM (1.5 hours)
- Evening: 8:00 PM - 9:00 PM (1 hour)
- Total Daily: 2.5 hours

Subject Focus:
- Priority 1: Chemistry (needs attention)
- Priority 2: Physics (numerical problems)
- Priority 3: Mathematics (word problems)
- Maintain: Computer Science, English

Weekly Goals:
- Complete all homework daily
- 1 hour extra on Chemistry`;
}

function generateAcademicImprovement(): string {
    const allSubjects: Record<string, SubjectData> = {
        ...personalData.subjects.core,
        ...personalData.subjects.elective,
        ...personalData.subjects.additional
    };
    
    const weakSubjects = Object.entries(allSubjects)
        .filter(([, data]) => (data as SubjectData).marks < 90)
        .sort((a, b) => (a[1] as SubjectData).marks - (b[1] as SubjectData).marks);
    
    return `Academic Improvement Plan:

Primary Focus: ${weakSubjects[0] ? weakSubjects[0][0] : 'All subjects!'}

Week-by-Week Plan:
- Week 1: Review basics
- Week 2: Practice problems
- Week 3: Take mock tests
- Week 4: Analyze and improve

Daily Study Routine:
- 30 mins - Focus subject
- 30 mins - Mathematics practice
- 30 mins - Physics/Chemistry review
- 30 mins - English/Computer Science

Target: Bring all subjects to 90% or above!`;
}

function generateCompleteImprovement(): string {
    return `Complete Personal Improvement Guide:

Academic Improvement:
- Focus on Chemistry (current: 85%, target: 90+)
- Practice Mathematics word problems daily

Attendance Goals:
- Target: 95%+ every month

Nutrition & Health:
- Follow the daily meal plan
- Drink 8 glasses of water daily
- Don't skip breakfast

Physical Health:
- Exercise daily (30 mins minimum)
- Get 8 hours of sleep

Daily Schedule:
- Wake up: 6:00 AM (weekdays)
- Sleep: 10:00 PM
- Study: 2.5 hours daily

Consistency is the key to success!`;
}

function generateDefaultResponse(query: string): string {
    const keywords = query.split(' ').filter(word => word.length > 3);
    
    if (keywords.some(word => ['marks', 'grades', 'performance'].includes(word))) {
        return generateAcademicSummary();
    }
    
    if (keywords.some(word => ['attendance', 'absent'].includes(word))) {
        return generateAttendanceOverview();
    }
    
    if (keywords.some(word => ['food', 'eat', 'meal'].includes(word))) {
        return generateDailyMealPlan();
    }
    
    return `Nexus AI Response

I can help you with:

Meals & Nutrition:
- "What should I eat for breakfast?"
- "Daily meal plan"
- "Weekly mess menu"

Academics:
- "What are my marks?"
- "All subjects"
- "Best performing subjects"

Attendance:
- "Attendance record"
- "Monthly attendance"

Daily Schedule:
- "Daily routine"
- "Study schedule"

Just ask me anything!`;
}
