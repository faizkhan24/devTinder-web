import { Bell, Check, Clock } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { setNotifications, markAllAsRead } from "../utils/notificationSlice";
import { useEffect, useState } from "react";

const NotificationBell = () => {
  const dispatch = useDispatch();
  const notifications = useSelector((store) => store.notifications.list);
  const unread = useSelector((store) => store.notifications.unreadCount);
  const [isOpen, setIsOpen] = useState(false);
   const user = useSelector((store) => store.user);

  // Theme variables
  const bgPage = "var(--background)";
  const bgCard = "var(--card-background)";
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";
  const gradientPrimary = "linear-gradient(90deg, var(--primary-red), #FF7F50)";

useEffect(() => {
    if (user) fetchNotifications();
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/notifications`, {
        withCredentials: true,
      });
      dispatch(setNotifications(res.data.data));
    } catch (err) {
      console.log(err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await axios.post(
        `${BASE_URL}/notifications/read-all`,
        {},
        { withCredentials: true }
      );
      dispatch(markAllAsRead());
    } catch (err) {
      console.log(err);
    }
  };

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full transition-all duration-300 hover:scale-110"
        style={{
          background: isOpen ? gradientPrimary : 'transparent',
          color: isOpen ? 'white' : textColor
        }}
      >
        <Bell className="w-6 h-6" />
        
        {/* Unread Badge with Animation */}
        {unread > 0 && (
          <span
            className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white rounded-full animate-pulse"
            style={{ background: primary }}
          >
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Notification Panel */}
          <div
            className="absolute right-0 mt-3 w-96 rounded-2xl shadow-2xl z-50 overflow-hidden"
            style={{
              background: bgCard,
              border: `1px solid ${muted}20`
            }}
          >
            {/* Header with Gradient */}
            <div
              className="px-6 py-4"
              style={{
                background: gradientPrimary,
                color: 'white'
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg">Notifications</h3>
                  {unread > 0 && (
                    <p className="text-sm opacity-90 mt-0.5">
                      {unread} unread notification{unread !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
                {unread > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    <Check className="w-4 h-4" />
                    Mark all
                  </button>
                )}
              </div>
            </div>

            {/* Notifications List */}
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{ background: `${muted}20` }}
                  >
                    <Bell className="w-8 h-8" style={{ color: muted }} />
                  </div>
                  <p className="text-center font-medium mb-1" style={{ color: textColor }}>
                    All caught up!
                  </p>
                  <p className="text-center text-sm" style={{ color: muted }}>
                    No new notifications
                  </p>
                </div>
              ) : (
                <div>
                  {notifications.map((notif, index) => (
                    <div
                      key={notif._id}
                      className="relative group"
                      style={{
                        borderBottom: index < notifications.length - 1 ? `1px solid ${muted}15` : 'none'
                      }}
                    >
                      {/* Unread Indicator */}
                      {!notif.read && (
                        <div
                          className="absolute left-0 top-0 bottom-0 w-1"
                          style={{ background: primary }}
                        />
                      )}

                      <div
                        className="px-6 py-4 transition-all duration-200 hover:scale-[1.02]"
                        style={{
                          background: !notif.read ? `${primary}08` : 'transparent'
                        }}
                      >
                        <div className="flex gap-3">
                          {/* Avatar with Status Ring */}
                          <div className="relative flex-shrink-0">
                            <img
                              src={notif.fromUserId?.photoUrl || "/placeholder.png"}
                              alt="User"
                              className="w-12 h-12 rounded-full object-cover ring-2"
                              style={{ ringColor: !notif.read ? primary : `${muted}30` }}
                            />
                            {!notif.read && (
                              <div
                                className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2"
                                style={{
                                  background: primary,
                                  borderColor: bgCard
                                }}
                              />
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <p
                              className="text-sm leading-relaxed mb-2"
                              style={{
                                color: textColor,
                                fontWeight: !notif.read ? '500' : '400'
                              }}
                            >
                              {notif.message}
                            </p>

                            {/* Time with Icon */}
                            <div className="flex items-center gap-1.5 text-xs" style={{ color: muted }}>
                              <Clock className="w-3.5 h-3.5" />
                              <span>{getTimeAgo(notif.createdAt)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div
                className="px-6 py-3 text-center border-t"
                style={{
                  borderColor: `${muted}20`,
                  background: `${muted}05`
                }}
              >
                <button
                  className="text-sm font-medium hover:underline transition-all duration-200"
                  style={{ color: primary }}
                >
                  View all notifications
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationBell;