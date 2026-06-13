const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// File-based Mock Model implementation for offline fallback
class MockModel {
  constructor(name, schema) {
    this.name = name;
    this.filePath = path.join(__dirname, `../data/${name.toLowerCase()}s.json`);
    this.ensureFileExists();
  }

  ensureFileExists() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2));
    }
  }

  async readData() {
    try {
      this.ensureFileExists();
      const content = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(content);
    } catch (e) {
      console.error(`Failed to read mock file: ${this.filePath}`, e);
      return [];
    }
  }

  async writeData(data) {
    try {
      this.ensureFileExists();
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    } catch (e) {
      console.error(`Failed to write mock file: ${this.filePath}`, e);
    }
  }

  // Mongoose sort polyfill
  sortData(data, sortOptions) {
    if (!sortOptions) return data;
    const sorted = [...data];
    // Simple sort for createdAt
    if (sortOptions.createdAt === -1) {
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return sorted;
  }

  find(query = {}) {
    const self = this;
    const chain = {
      _sortOptions: null,
      sort(sortOptions) {
        this._sortOptions = sortOptions;
        return this;
      },
      then(resolve, reject) {
        return self.readData()
          .then(data => {
            let filtered = data.filter(item => {
              for (const key in query) {
                if (item[key] !== query[key]) return false;
              }
              return true;
            });
            if (this._sortOptions) {
              filtered = self.sortData(filtered, this._sortOptions);
            }
            return resolve(filtered);
          })
          .catch(reject);
      },
      catch(reject) {
        return this.then(undefined, reject);
      }
    };
    return chain;
  }

  async findOne(query = {}) {
    const data = await this.readData();
    const result = data.find(item => {
      for (let key in query) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });
    return result || null;
  }

  async findById(id) {
    const data = await this.readData();
    return data.find(item => item._id === id) || null;
  }

  async countDocuments() {
    const data = await this.readData();
    return data.length;
  }

  async findByIdAndUpdate(id, update, options = {}) {
    const data = await this.readData();
    const idx = data.findIndex(item => item._id === id);
    if (idx === -1) return null;

    const item = data[idx];
    const fieldsToUpdate = update.$set || update;
    Object.assign(item, fieldsToUpdate);
    item.updatedAt = new Date().toISOString();

    data[idx] = item;
    await this.writeData(data);
    return item;
  }

  async findByIdAndDelete(id) {
    const data = await this.readData();
    const idx = data.findIndex(item => item._id === id);
    if (idx === -1) return null;
    const removed = data.splice(idx, 1)[0];
    await this.writeData(data);
    return removed;
  }

  async insertMany(items) {
    const data = await this.readData();
    const processed = items.map(item => ({
      _id: Math.random().toString(36).substring(2, 9),
      ...item,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));
    data.push(...processed);
    await this.writeData(data);
    return processed;
  }

  // Mimic 'new Model({...})'
  createInstance(obj) {
    const modelName = this.name;
    const filePath = this.filePath;
    const read = this.readData.bind(this);
    const write = this.writeData.bind(this);

    const instance = {
      _id: Math.random().toString(36).substring(2, 9),
      ...obj,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      save: async function() {
        const data = await read();
        data.push(this);
        await write(data);
        return this;
      }
    };
    return instance;
  }
}

// Proxies mongoose model to transparently support mock database if disconnected
function createModelProxy(modelName, schema) {
  let mongooseModel = null;
  let mockModel = null;

  const getTarget = () => {
    // Check if connected
    if (mongoose.connection.readyState === 1) {
      if (!mongooseModel) {
        try {
          mongooseModel = mongoose.model(modelName);
        } catch (e) {
          mongooseModel = mongoose.model(modelName, schema);
        }
      }
      return mongooseModel;
    } else {
      if (!mockModel) {
        mockModel = new MockModel(modelName, schema);
      }
      return mockModel;
    }
  };

  return new Proxy(function() {}, {
    construct(target, argumentsList) {
      const activeModel = getTarget();
      if (activeModel instanceof mongoose.Model) {
        return new activeModel(...argumentsList);
      } else {
        return activeModel.createInstance(argumentsList[0]);
      }
    },
    get(target, prop) {
      const activeModel = getTarget();
      const value = activeModel[prop];
      if (typeof value === 'function') {
        return value.bind(activeModel);
      }
      return value;
    }
  });
}

module.exports = {
  createModelProxy
};
