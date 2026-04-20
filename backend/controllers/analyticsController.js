const { initDB } = require("../db");

exports.getAdminAnalytics = async (req, res) => {
  try {
    const db = await initDB();
    const data = db.data;

    // Basic aggregation
    const totalStudents = data.users.filter(u => u.role === 'student').length;
    const totalTeachers = data.users.filter(u => u.role === 'teacher').length;
    
    // Revenue from transactions
    const totalRevenue = data.transactions
      ? data.transactions.reduce((sum, t) => sum + (t.amount || 0), 0)
      : 0;

    // Attendance rate
    const totalAttendanceRecords = data.attendance.length;
    const presentCount = data.attendance.filter(a => a.status === 'present').length;
    const attendanceRate = totalAttendanceRecords > 0 
      ? (presentCount / totalAttendanceRecords) * 100 
      : 0;

    res.json({
      success: true,
      data: {
        totalStudents,
        totalTeachers,
        totalRevenue,
        attendanceRate,
        enrollmentTrend: [
          { month: 'Jan', count: 1200 },
          { month: 'Feb', count: 1220 },
          { month: 'Mar', count: 1248 }
        ],
        revenueTrend: [
          { month: 'Jan', amount: 150000 },
          { month: 'Feb', amount: 165000 },
          { month: 'Mar', amount: 184200 }
        ]
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudentAnalytics = async (req, res) => {
  try {
    const db = await initDB();
    const userId = req.params.id;
    const data = db.data;

    const userAttendance = data.attendance.filter(a => a.userId === userId);
    const presentCount = userAttendance.filter(a => a.status === 'present').length;
    const attendanceRate = userAttendance.length > 0 
      ? (presentCount / userAttendance.length) * 100 
      : 0;

    // Mock GPA trend
    const gpaTrend = [
      { semester: 'Sem 1', gpa: 3.5 },
      { semester: 'Sem 2', gpa: 3.65 },
      { semester: 'Sem 3', gpa: 3.72 }
    ];

    res.json({
      success: true,
      data: {
        attendanceRate,
        gpaTrend,
        points: data.gamification.points[userId] || 0,
        badges: data.gamification.badges[userId] || []
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
