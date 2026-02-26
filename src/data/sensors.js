// Sensors keyed by building ID
export const SENSORS = {
  1: [
    { id: 'S101', type: 'Smoke',     status: 'alert',   battery: 62, signal: 88, lastPing: '2 min ago', x: 80,  y: 120 },
    { id: 'S102', type: 'Heat',      status: 'alert',   battery: 45, signal: 71, lastPing: '1 min ago', x: 240, y: 80  },
    { id: 'S103', type: 'CO2',       status: 'ok',      battery: 91, signal: 95, lastPing: '30 sec ago',x: 160, y: 260 },
    { id: 'S104', type: 'Sprinkler', status: 'ok',      battery: 88, signal: 93, lastPing: '45 sec ago',x: 310, y: 170 },
    { id: 'S105', type: 'Gas',       status: 'warning', battery: 23, signal: 55, lastPing: '5 min ago', x: 90,  y: 310 },
    { id: 'S106', type: 'Smoke',     status: 'ok',      battery: 79, signal: 89, lastPing: '1 min ago', x: 380, y: 100 },
    { id: 'S107', type: 'Heat',      status: 'ok',      battery: 67, signal: 78, lastPing: '2 min ago', x: 280, y: 330 },
    { id: 'S108', type: 'Sprinkler', status: 'warning', battery: 34, signal: 62, lastPing: '3 min ago', x: 420, y: 240 },
  ],
  2: [
    { id: 'S201', type: 'Smoke',     status: 'alert',   battery: 55, signal: 82, lastPing: '1 min ago', x: 120, y: 150 },
    { id: 'S202', type: 'Heat',      status: 'ok',      battery: 90, signal: 96, lastPing: '30 sec ago',x: 300, y: 200 },
    { id: 'S203', type: 'CO2',       status: 'alert',   battery: 41, signal: 69, lastPing: '4 min ago', x: 200, y: 300 },
    { id: 'S204', type: 'Sprinkler', status: 'ok',      battery: 85, signal: 91, lastPing: '50 sec ago',x: 360, y: 120 },
    { id: 'S205', type: 'Gas',       status: 'ok',      battery: 76, signal: 88, lastPing: '1 min ago', x: 180, y: 180 },
    { id: 'S206', type: 'Smoke',     status: 'warning', battery: 28, signal: 48, lastPing: '8 min ago', x: 80,  y: 280 },
  ],
  3: [
    { id: 'S301', type: 'Smoke',     status: 'ok',      battery: 88, signal: 94, lastPing: '30 sec ago',x: 200, y: 180 },
    { id: 'S302', type: 'Heat',      status: 'ok',      battery: 91, signal: 97, lastPing: '45 sec ago',x: 350, y: 250 },
    { id: 'S303', type: 'CO2',       status: 'ok',      battery: 74, signal: 86, lastPing: '1 min ago', x: 120, y: 320 },
    { id: 'S304', type: 'Sprinkler', status: 'ok',      battery: 82, signal: 90, lastPing: '2 min ago', x: 400, y: 140 },
  ],
  4: [
    { id: 'S401', type: 'Smoke',     status: 'ok',      battery: 95, signal: 98, lastPing: '20 sec ago',x: 150, y: 200 },
    { id: 'S402', type: 'Heat',      status: 'ok',      battery: 88, signal: 93, lastPing: '40 sec ago',x: 320, y: 160 },
    { id: 'S403', type: 'CO2',       status: 'ok',      battery: 79, signal: 87, lastPing: '1 min ago', x: 240, y: 280 },
  ],
};
