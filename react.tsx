import { useEffect, useState } from "react";

interface Notification {
    id: number;
    title: string;
    message: string;
    created_at: string;
}

export default function NotificationList() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://yourdomain.com/get_notifications.php")
            .then(res => res.json())
            .then(data => {
                setNotifications(data.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h2>Notifications</h2>
            {notifications.map((n) => (
                <div key={n.id} style={{border: "1px solid #ccc", padding: "10px", marginBottom: "10px"}}>
                    <h3>{n.title}</h3>
                    <p>{n.message}</p>
                    <small>{new Date(n.created_at).toLocaleString()}</small>
                </div>
            ))}
        </div>
    );
}
