import { Track, Direction } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'Neon Wave',
    color: '#00ffcc', // Neon Cyan/Green
    duration: 180,
  },
  {
    id: '2',
    title: 'Synth Rush',
    artist: 'Retrowave',
    color: '#ff00ff', // Neon Pink
    duration: 215,
  },
  {
    id: '3',
    title: 'Midnight Grid',
    artist: 'Dark Synth',
    color: '#39ff14', // Neon Green
    duration: 195,
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
export const INITIAL_DIRECTION = Direction.UP;
export const GAME_SPEED = 100; // ms
