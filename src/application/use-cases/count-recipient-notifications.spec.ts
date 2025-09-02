import { makeNotification } from '@test/factories/notifications-factory';
import { InMemoryNotificationRepository } from '@test/repositories/in-memory-notifications-repository';

import { CountRecipientNotification } from './count-recipient-notifications';
// import { NotificationNotFound } from './errors/notification-not-found';

describe('Count recipients notifications', () => {
  it('should be able to send a notification', async () => {
    const notificationRepository = new InMemoryNotificationRepository();
    const countRecipientNotifications = new CountRecipientNotification(
      notificationRepository,
    );

    await notificationRepository.create(
      makeNotification({ recipientId: '15458-4563-4633' }),
    );

    await notificationRepository.create(
      makeNotification({ recipientId: '15458-4563-4633' }),
    );

    await notificationRepository.create(
      makeNotification({ recipientId: '15458-4563-4634' }),
    );

    const { count } = await countRecipientNotifications.execute({
      recipientId: '15458-4563-4633',
    });

    expect(count).toEqual(2);
  });

  // it('should not be able to cancel a notification when it does not exist', async () => {
  //   const notificationRepository = new InMemoryNotificationRepository();
  //   const countRecipientNotifications = new CountRecipientNotifications(
  //     notificationRepository,
  //   );

  //   expect(async () => {
  //     return await CountRecipientNotifications.execute({
  //       notificationId: 'fake-notification-id',
  //     });
  //   }).rejects.toThrow(NotificationNotFound);
  // });
});
