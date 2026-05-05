import React from 'react';

function NotificationCenter({ notifications }) {
    if (!notifications.length) {
        return null;
    }

    return (
        <div>
            {notifications.map((item) => (
                <div className="notification" key={item.id}>
                    <strong>{item.title}</strong>
                    <div className="small">{item.message}</div>
                </div>
            ))}
        </div>
    );
}

export default NotificationCenter;
