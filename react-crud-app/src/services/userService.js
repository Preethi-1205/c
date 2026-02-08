class UserService {
  constructor() {
    this.storageKey = 'user_crud_app_data';
    this.users = this.loadFromStorage();
    this.nextId = this.getNextId();
  }

  // Load users from localStorage
  loadFromStorage() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading from storage:', error);
      return [];
    }
  }

  // Save users to localStorage
  saveToStorage() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.users));
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }

  // Get next available ID
  getNextId() {
    if (this.users.length === 0) return 1;
    return Math.max(...this.users.map(u => u.id)) + 1;
  }

  // Simulate network delay
  delay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // GET ALL USERS
  async getAll() {
    await this.delay(300);
    return [...this.users];
  }

  // GET USER BY ID
  async getById(id) {
    await this.delay(200);
    const user = this.users.find(u => u.id === id);
    return user ? { ...user } : null;
  }

  // CREATE NEW USER
  async create(userData) {
    await this.delay(400);
    
    const newUser = {
      id: this.nextId++,
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.users.push(newUser);
    this.saveToStorage();
    
    return { ...newUser };
  }

  // UPDATE EXISTING USER
  async update(id, userData) {
    await this.delay(400);
    
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) {
      throw new Error('User not found');
    }
    
    this.users[index] = {
      ...this.users[index],
      ...userData,
      id: this.users[index].id,
      createdAt: this.users[index].createdAt,
      updatedAt: new Date().toISOString()
    };
    
    this.saveToStorage();
    
    return { ...this.users[index] };
  }

  // DELETE USER
  async delete(id) {
    await this.delay(300);
    
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) {
      throw new Error('User not found');
    }
    
    this.users.splice(index, 1);
    this.saveToStorage();
    
    return true;
  }

  // CLEAR ALL USERS
  async clearAll() {
    this.users = [];
    this.nextId = 1;
    this.saveToStorage();
    return true;
  }
}

// Export singleton instance
export const userService = new UserService();