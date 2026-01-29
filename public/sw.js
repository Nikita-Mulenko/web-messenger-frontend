self.addEventListener('push', function(event) {
  // Получаем данные из payload
  const data = event.data ? event.data.json() : {};

  const title = data.title || 'Уведомление';
  const options = {
    body: data.body || 'Текст по умолчанию',
    icon: data.icon || '/icon.png',
    badge: data.badge || '/badge.png',
    data: data.data || {} // можно передать доп. данные
  };

  // Показываем уведомление
  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});