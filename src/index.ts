import * as factory from './factory';

console.log('==== Factory method implementation testing ====');
let notification = factory.createNotification(factory.NotificationTypes.SMS);
notification.send();
notification = factory.createNotification(factory.NotificationTypes.Email);
notification.send();
notification = factory.createNotification(factory.NotificationTypes.PUSH);
notification.send();

