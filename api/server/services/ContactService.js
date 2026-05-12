const fs = require('fs');
const fastcsv = require('fast-csv');
const mongoose = require('mongoose');
const Contact = require('../../models/Contact');

class ContactService {
  /**
   * Fetch contacts with pagination and optional text search.
   */
  async getContacts({ page = 1, limit = 50, search = '' }) {
    const query = {};
    
    if (search) {
      // Use MongoDB text search for efficient querying
      query.$text = { $search: search };
    }

    const skip = (page - 1) * limit;
    
    // If searching, sort by text score, otherwise sort by creation date
    const sort = search ? { score: { $meta: 'textScore' } } : { created_at: -1 };
    const projection = search ? { score: { $meta: 'textScore' } } : {};

    const [contacts, total] = await Promise.all([
      Contact.find(query, projection)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Contact.countDocuments(query)
    ]);

    return {
      contacts,
      total,
      page,
      pages: Math.ceil(total / limit)
    };
  }

  /**
   * Create a single contact
   */
  async createContact(data) {
    const contact = new Contact(data);
    return await contact.save();
  }

  /**
   * Get a single contact by ID
   */
  async getContactById(id) {
    return await Contact.findOne({ id }).lean();
  }

  /**
   * Update a contact
   */
  async updateContact(id, data) {
    return await Contact.findOneAndUpdate({ id }, data, { new: true }).lean();
  }

  /**
   * Delete a contact
   */
  async deleteContact(id) {
    return await Contact.findOneAndDelete({ id });
  }

  /**
   * Stream and import CSV efficiently to handle up to 1M contacts.
   * Uses fast-csv for low memory footprint and batch insert for MongoDB performance.
   */
  async importCSV(filePath) {
    return new Promise((resolve, reject) => {
      const BATCH_SIZE = 1000;
      let batch = [];
      let totalInserted = 0;
      let errors = [];

      const stream = fs.createReadStream(filePath);
      
      const csvStream = fastcsv
        .parse({ headers: true, trim: true })
        .on('data', async (row) => {
          // Pause stream while we process the batch to prevent memory overflow
          csvStream.pause();

          try {
            // Standard fields
            const contactData = {
              name: row.name,
              company: row.company,
              role: row.role,
              email: row.email,
              notes: row.notes,
              attributes: {}
            };

            // Map arbitrary extra columns to attributes
            const standardFields = ['name', 'company', 'role', 'email', 'notes', 'id', 'created_at'];
            for (const [key, value] of Object.entries(row)) {
              if (!standardFields.includes(key.toLowerCase()) && value) {
                contactData.attributes[key] = value;
              }
            }

            if (!contactData.name) {
              errors.push(`Row missing name: ${JSON.stringify(row)}`);
              return csvStream.resume();
            }

            batch.push(contactData);

            if (batch.length >= BATCH_SIZE) {
              await Contact.insertMany(batch, { ordered: false });
              totalInserted += batch.length;
              batch = [];
            }
          } catch (error) {
            errors.push(`Error processing row: ${error.message}`);
          } finally {
            csvStream.resume();
          }
        })
        .on('end', async () => {
          try {
            // Insert remaining
            if (batch.length > 0) {
              await Contact.insertMany(batch, { ordered: false });
              totalInserted += batch.length;
            }
            
            // Clean up file
            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);
            }

            resolve({
              success: true,
              totalInserted,
              errors: errors.length > 0 ? errors.slice(0, 100) : [] // Limit error array size
            });
          } catch (error) {
            reject(error);
          }
        })
        .on('error', (error) => {
          reject(error);
        });

      stream.pipe(csvStream);
    });
  }
}

module.exports = new ContactService();
