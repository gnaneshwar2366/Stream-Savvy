const USERS_KEY = 'streamsavvy_users';
const SESSION_KEY = 'streamsavvy_session';
const BOOKMARKS_KEY = 'streamsavvy_bookmarks';

const ADMIN_EMAILS = [
  'admin@streamsavvy.com',
  'superadmin@streamsavvy.com',
  'moderator@streamsavvy.com'
];

export const authService = {
  register(username, email, password) {
    const users = this.getUsers();

    if (users.find(u => u.email === email)) {
      throw new Error('Email already exists');
    }

    if (users.find(u => u.username === username)) {
      throw new Error('Username already exists');
    }

    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password,
      isAdmin: ADMIN_EMAILS.includes(email),
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    return this.createSession(newUser);
  },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    return this.createSession(user);
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser() {
    const session = localStorage.getItem(SESSION_KEY);
    if (!session) return null;

    try {
      const { userId, expiresAt } = JSON.parse(session);

      if (new Date(expiresAt) < new Date()) {
        this.logout();
        return null;
      }

      const users = this.getUsers();
      const user = users.find(u => u.id === userId);

      if (user) {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      }

      return null;
    } catch (error) {
      return null;
    }
  },

  createSession(user) {
    const { password, ...userWithoutPassword } = user;

    const session = {
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));

    return userWithoutPassword;
  },

  getUsers() {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  },

  addBookmark(userId, contentId, contentType) {
    const bookmarks = this.getBookmarks();

    if (!bookmarks[userId]) {
      bookmarks[userId] = [];
    }

    const bookmark = { contentId, contentType, addedAt: new Date().toISOString() };

    const exists = bookmarks[userId].find(
      b => b.contentId === contentId && b.contentType === contentType
    );

    if (!exists) {
      bookmarks[userId].push(bookmark);
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    }
  },

  removeBookmark(userId, contentId, contentType) {
    const bookmarks = this.getBookmarks();

    if (bookmarks[userId]) {
      bookmarks[userId] = bookmarks[userId].filter(
        b => !(b.contentId === contentId && b.contentType === contentType)
      );
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    }
  },

  getUserBookmarks(userId) {
    const bookmarks = this.getBookmarks();
    return bookmarks[userId] || [];
  },

  isBookmarked(userId, contentId, contentType) {
    const bookmarks = this.getUserBookmarks(userId);
    return bookmarks.some(b => b.contentId === contentId && b.contentType === contentType);
  },

  getBookmarks() {
    const bookmarks = localStorage.getItem(BOOKMARKS_KEY);
    return bookmarks ? JSON.parse(bookmarks) : {};
  }
};
