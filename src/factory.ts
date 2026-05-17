//Implement Factory Method as you are building a notification system , depending on the notification type ( Email,SMS,PUSH) the system should send the notification in different ways , use the factory method pattern so your client code is decoupled from the concrete notification sender

export enum NotificationTypes {
    Email,
    SMS,
    PUSH
}

interface NotificationCenter {
    send: () => void;
}

class Sms implements NotificationCenter {
    send() {
        console.log("Sending SMS Notification");
    }
}

class Push implements NotificationCenter {
    send() {
        console.log("Sending Push Notification");
    }
}

class Email implements NotificationCenter {
    send() {
        console.log("Sending Email Notification");
    }
}

export function createNotification(notificationType: NotificationTypes): NotificationCenter {
    switch (notificationType) {
        case NotificationTypes.SMS:
            return new Sms();
        case NotificationTypes.PUSH:
            return new Push();
        case NotificationTypes.Email:
            return new Email();
        default:
            throw new Error("Not supported notification");
    }
}


