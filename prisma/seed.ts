import { PrismaClient, Role, AttendanceStatus, MealType, ItemStatus } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting Seeding Process...')

    // 1. Clean up existing data
    await prisma.attendance.deleteMany()
    await prisma.marketItem.deleteMany()
    await prisma.messMenu.deleteMany()
    await prisma.subject.deleteMany()
    await prisma.user.deleteMany()

    // 2. Create User (Shaurya)
    const shaurya = await prisma.user.create({
        data: {
            name: 'Shaurya Kapoor',
            email: 'shaurya.25bcs420@cumail.in',
            password: 'hashed_password_123', // Mock
            role: Role.STUDENT,
            rollNumber: '25BCS-420',
            course: 'B.E. CSE',
            section: 'INT-A',
        },
    })

    console.log('👤 Created User: Shaurya')

    // 3. Create Subjects
    const subjectsData = [
        { name: 'Data Structures', code: 'CS301', credits: 4 },
        { name: 'Algorithms', code: 'CS304', credits: 4 },
        { name: 'Operating Systems', code: 'CS305', credits: 3 },
        { name: 'Computer Networks', code: 'CS309', credits: 3 },
        { name: 'Full Stack Dev', code: 'CS401', credits: 5 },
    ]

    const subjects = []
    for (const s of subjectsData) {
        const subject = await prisma.subject.create({ data: s })
        subjects.push(subject)
    }
    console.log(`📚 Created ${subjects.length} Subjects`)

    // 4. Generate Attendance
    // Scenario: Good attendance in DS, Bad in OS
    const today = new Date()

    // CS301 (Data Structures) - 85%
    for (let i = 0; i < 20; i++) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)
        await prisma.attendance.create({
            data: {
                date: date,
                status: i % 7 === 0 ? AttendanceStatus.ABSENT : AttendanceStatus.PRESENT,
                studentId: shaurya.id,
                subjectId: subjects.find(s => s.code === 'CS301')!.id
            }
        })
    }

    // CS305 (OS) - Risk Zone (60%)
    for (let i = 0; i < 15; i++) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)
        await prisma.attendance.create({
            data: {
                date: date,
                status: i % 3 === 0 ? AttendanceStatus.ABSENT : AttendanceStatus.PRESENT,
                studentId: shaurya.id,
                subjectId: subjects.find(s => s.code === 'CS305')!.id
            }
        })
    }
    console.log('📉 Generated Attendance Records')

    // 5. Create Mess Menu
    await prisma.messMenu.create({
        data: {
            date: new Date(),
            meal: MealType.LUNCH,
            items: 'Rajma Chawal, Mix Veg, Raita, Salad',
            rating: 4.5,
            isLive: false
        }
    })

    await prisma.messMenu.create({
        data: {
            date: new Date(),
            meal: MealType.SNACKS, // Currently Live
            items: 'Aloo Bonda, Tea, Coffee',
            rating: 4.2,
            isLive: true
        }
    })

    console.log('🍔 Created Mess Menu')

    // 6. Create Marketplace Items
    await prisma.marketItem.create({
        data: {
            title: 'Draven Drafter (Engineering Graphics)',
            description: 'Barely used drafter, good condition. Urgent sell.',
            price: 250,
            category: 'Stationery',
            status: ItemStatus.AVAILABLE,
            sellerId: shaurya.id,
        }
    })

    await prisma.marketItem.create({
        data: {
            title: 'Scientific Calculator fx-991ES',
            description: 'Original Casio calculator.',
            price: 800,
            category: 'Electronics',
            status: ItemStatus.AVAILABLE,
            sellerId: shaurya.id,
        }
    })

    console.log('🛒 Created Marketplace Items')
    console.log('✅ Seeding Complete!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
