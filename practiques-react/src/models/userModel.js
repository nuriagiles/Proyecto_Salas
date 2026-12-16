export const defaultUser = {
  id: '',               
  username: '',         
  email: '',
  role: 'player',       
  accountStatus: 'active', 
  presence: 'online',   
  avatar: {
    url: null,
    initial: 'U',
    frameColor: 'fuchsia', 
  },
  metadata: {
    createdAt: '',
    region: 'EU-ES',
    strikes: 0,
  },
  friends: [],          
  notifications: [],    
  settings: {
    graphics: { quality: 'high', region: 'auto', bloom: true, showFps: false },
    audio: { master: 80, sfx: 65, voice: 100, micMode: 'voice_activity', noiseSuppression: true, muted: false },
    privacy: { invitesFrom: 'friends', allowDirectJoin: true, allowFriendRequests: true },
    twoFactorEnabled: false,
  },
};

export const mockUsers = [
  {
    id: '120391',
    username: 'user120391',
    email: 'jugador@riftlobby.gg',
    password: '123',
    role: 'player', // Al entrar verá el Lobby normal (menu.html)
    presence: 'online',
    avatar: { initial: 'U', frameColor: 'fuchsia' },
  },
  {
    id: '999001',
    username: 'admin',
    email: 'admin@riftlobby.gg',
    password: 'admin',
    role: 'admin', // Al entrar verá el Lobby con panel de control (admin.html)
    presence: 'online',
    avatar: { initial: 'A', frameColor: 'amber' },
  },
];