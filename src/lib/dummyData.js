export const overview = { total: 2, free: 1, occupied: 1, allowed: 28, denied: 3 }
export const slots = [{ id: 'A', status: 'occupied', vehicle: 'Card 9F3A', since: '09:42 AM' }, { id: 'B', status: 'free', vehicle: null, since: 'Available now' }]
export const sensors = [{ name: 'Gas sensor', value: 'Normal', detail: '312 ppm', icon: 'gas' }, { name: 'Flame sensor', value: 'Clear', detail: 'No flame detected', icon: 'fire' }, { name: 'IR sensors', value: 'Online', detail: '2 of 2 responding', icon: 'sensor' }]
export const accessLogs = [
  { id: 1, cardId: '9F3A-72B1', status: 'Allowed', action: 'Entry granted', time: 'Today, 09:42 AM', duration: 'In progress', fee: '-' },
  { id: 2, cardId: '5C18-AD02', status: 'Denied', action: 'Unknown card', time: 'Today, 09:19 AM', duration: '-', fee: '-' },
  { id: 3, cardId: '8E44-CF91', status: 'Allowed', action: 'Exit recorded', time: 'Today, 08:54 AM', duration: '1h 12m', fee: 'à§³ 30' },
  { id: 4, cardId: '2D70-FA60', status: 'Allowed', action: 'Entry granted', time: 'Today, 08:23 AM', duration: 'In progress', fee: '-' },
  { id: 5, cardId: '6A92-BD14', status: 'Allowed', action: 'Exit recorded', time: 'Yesterday, 06:40 PM', duration: '2h 08m', fee: 'à§³ 60' },
  { id: 6, cardId: '1F55-AC78', status: 'Denied', action: 'Lot full', time: 'Yesterday, 06:12 PM', duration: '-', fee: '-' },
]

