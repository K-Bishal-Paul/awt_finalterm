import { useStudents } from '../context/StudentContext';

/**
 * Notification
 * Success toast. StudentContext raises the message and dismisses it
 * automatically after 3 seconds.
 */
const Notification = () => {
  const { notification } = useStudents();

  if (!notification) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-icon" aria-hidden="true">
        ✓
      </span>
      <span>{notification}</span>
    </div>
  );
};

export default Notification;
