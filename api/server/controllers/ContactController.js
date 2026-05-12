const ContactService = require('../services/ContactService');

class ContactController {
  async getContacts(req, res) {
    try {
      const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 50;
      const search = req.query.search || '';

      const result = await ContactService.getContacts({ page, limit, search });
      res.json(result);
    } catch (error) {
      console.error('Error fetching contacts:', error);
      res.status(500).json({ message: 'Internal server error fetching contacts' });
    }
  }

  async getContact(req, res) {
    try {
      const contact = await ContactService.getContactById(req.params.id);
      if (!contact) {
        return res.status(404).json({ message: 'Contact not found' });
      }
      res.json(contact);
    } catch (error) {
      console.error('Error fetching contact:', error);
      res.status(500).json({ message: 'Internal server error fetching contact' });
    }
  }

  async createContact(req, res) {
    try {
      // Validate required fields
      if (!req.body.name) {
        return res.status(400).json({ message: 'Name is required' });
      }
      const contact = await ContactService.createContact(req.body);
      res.status(201).json(contact);
    } catch (error) {
      console.error('Error creating contact:', error);
      res.status(500).json({ message: 'Internal server error creating contact' });
    }
  }

  async updateContact(req, res) {
    try {
      const contact = await ContactService.updateContact(req.params.id, req.body);
      if (!contact) {
        return res.status(404).json({ message: 'Contact not found' });
      }
      res.json(contact);
    } catch (error) {
      console.error('Error updating contact:', error);
      res.status(500).json({ message: 'Internal server error updating contact' });
    }
  }

  async deleteContact(req, res) {
    try {
      const contact = await ContactService.deleteContact(req.params.id);
      if (!contact) {
        return res.status(404).json({ message: 'Contact not found' });
      }
      res.json({ message: 'Contact deleted successfully' });
    } catch (error) {
      console.error('Error deleting contact:', error);
      res.status(500).json({ message: 'Internal server error deleting contact' });
    }
  }

  async uploadCSV(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No CSV file provided' });
      }

      const result = await ContactService.importCSV(req.file.path);
      res.json({
        message: 'CSV import completed',
        ...result
      });
    } catch (error) {
      console.error('Error importing CSV:', error);
      res.status(500).json({ message: 'Internal server error importing CSV' });
    }
  }
}

module.exports = new ContactController();
