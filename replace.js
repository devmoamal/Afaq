const fs = require('fs');
const path = require('path');

const files = [
  'shared/src/validations/index.ts',
  'shared/src/constants/routes.ts',
  'shared/src/types/domain.ts',
  'server/src/db/schema/routes.schema.ts',
  'server/src/repositories/route.repository.ts',
  'server/src/repositories/ticket.repository.ts',
  'server/src/repositories/flight.repository.ts',
  'server/src/services/flight.service.ts',
  'server/src/routes/public/flight.route.ts',
  'admin/src/features/routes/components/RouteForm.tsx',
  'admin/src/features/routes/components/RouteItem.tsx',
  'admin/src/features/routes/components/RouteTable.tsx',
  'admin/src/features/routes/types.ts',
  'admin/src/features/flights/components/FlightForm.tsx',
  'admin/src/features/flights/components/FlightItem.tsx',
  'admin/src/features/flights/components/FlightTable.tsx',
  'admin/src/features/tickets/components/TicketPrintView.tsx',
  'admin/src/features/tickets/components/TicketTable.tsx',
  'admin/src/features/bookings/components/BookingForm.tsx'
];

files.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    content = content.replace(/\borigin\b/g, 'from');
    content = content.replace(/\bdestination\b/g, 'to');
    fs.writeFileSync(fullPath, content);
    console.log('Updated ' + file);
  } else {
    console.log('File not found: ' + file);
  }
});
