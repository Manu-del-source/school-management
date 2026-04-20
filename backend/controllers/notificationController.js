const { initDB } = require("../db");

exports.getNotifications = async (req, res) => {
  try {
    const db = await initDB();
    const notifications = db.data.notifications.filter(n => n.userId === req.user.id);
    res.json({ success: true, data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const db = await initDB();
    const notification = db.data.notifications.find(n => n.id === req.params.id && n.userId === req.user.id);
    if (notification) {
      notification.read = true;
      await db.write();
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createNotification = async (userId, message, type = 'info') => {
  try {
    const db = await initDB();
    const newNotification = {
      id: Date.now().toString(),
      userId,
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false
    };
    db.data.notifications.push(newNotification);
    await db.write();
    return newNotification;
  } catch (error) {
    console.error("Failed to create notification:", error);
  }
};
