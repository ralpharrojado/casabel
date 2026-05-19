'use client';

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DOW_LABELS  = ['Su','Mo','Tu','We','Th','Fr','Sa'];

function buildMonth(year, month) {
  const firstDow    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

function pad(n) { return String(n).padStart(2, '0'); }

export default function RoomCalendar({ unavailableDates = [], onToggle, isAdmin = false }) {
  const now   = new Date();
  const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const unavailSet = new Set(unavailableDates);

  const months = [
    { year: now.getFullYear(), month: now.getMonth() },
    {
      year:  now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear(),
      month: (now.getMonth() + 1) % 12,
    },
  ];

  return (
    <div className="room-cal">
      {months.map(({ year, month }) => {
        const cells = buildMonth(year, month);
        return (
          <div key={`${year}-${month}`} className="room-cal-month">
            <div className="room-cal-title">{MONTH_NAMES[month]} {year}</div>
            <div className="room-cal-grid">
              {DOW_LABELS.map((d) => (
                <span key={d} className="room-cal-dow">{d}</span>
              ))}
              {cells.map((day, i) => {
                if (!day) return <span key={`e-${i}`} />;

                const dateStr  = `${year}-${pad(month + 1)}-${pad(day)}`;
                const isPast   = dateStr < todayStr;
                const isToday  = dateStr === todayStr;
                const isUnavail = unavailSet.has(dateStr);

                const classes = [
                  'room-cal-day',
                  isPast    ? 'past'    : '',
                  isToday   ? 'today'   : '',
                  isUnavail ? 'unavail' : '',
                  isAdmin   ? 'admin-clickable' : '',
                ].filter(Boolean).join(' ');

                return (
                  <span
                    key={dateStr}
                    className={classes}
                    onClick={() => isAdmin && !isPast && onToggle?.(dateStr)}
                    title={isAdmin && !isPast ? (isUnavail ? 'Mark as available' : 'Mark as unavailable') : undefined}
                  >
                    {day}
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
