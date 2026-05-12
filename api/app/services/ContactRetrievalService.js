const Contact = require('../../models/Contact');

class ContactRetrievalService {
  /**
   * Simple heuristic to detect if the query is asking about a contact or contacts in general.
   * In a more advanced implementation, this could use an LLM or an Intent Classifier.
   */
  isContactQuery(query) {
    const contactKeywords = [
      'who works at', 'who is', 'contact', 'contacts', 'tell me about', 
      'do we know anyone', 'what do we know about', 'cto', 'ceo', 'engineer'
    ];
    const lowercaseQuery = query.toLowerCase();
    return contactKeywords.some(keyword => lowercaseQuery.includes(keyword));
  }

  /**
   * Extracts potential search terms (names, companies, roles) from the query.
   * Strips out common conversational words.
   */
  extractSearchTerms(query) {
    // Remove common stop words and question words
    const stopWords = ['who', 'what', 'when', 'where', 'why', 'how', 'is', 'are', 'do', 'we', 'know', 'about', 'at', 'in', 'the', 'a', 'an', 'works', 'interested', 'anyone'];
    let terms = query.toLowerCase()
      .replace(/[^\w\s]/g, '') // remove punctuation
      .split(/\s+/)
      .filter(word => !stopWords.includes(word) && word.length > 1);
    
    return terms.join(' ');
  }

  /**
   * Retrieves the top most relevant contacts based on extracted terms.
   * Uses the MongoDB text index. Returns a maximum of 5 contacts to avoid exceeding context limits.
   */
  async retrieveRelevantContacts(searchTerms) {
    if (!searchTerms) return [];

    try {
      const contacts = await Contact.find(
        { $text: { $search: searchTerms } },
        { score: { $meta: 'textScore' } } // Project the text score
      )
      .sort({ score: { $meta: 'textScore' } }) // Sort by highest relevance
      .limit(5) // Strict limit to avoid blowing up the prompt
      .lean();

      return contacts;
    } catch (error) {
      console.error('Error retrieving relevant contacts:', error);
      return [];
    }
  }

  /**
   * Builds a compact markdown or text context from the retrieved contacts
   * to inject into the LLM prompt.
   */
  buildContactContext(contacts) {
    if (!contacts || contacts.length === 0) {
      return '';
    }

    let contextString = `\n\n### CRM Contact Information (For context only):\n`;
    contextString += `The following contacts from the user's CRM might be relevant to the query:\n\n`;

    contacts.forEach(contact => {
      contextString += `- **Name**: ${contact.name}\n`;
      if (contact.company) contextString += `  **Company**: ${contact.company}\n`;
      if (contact.role) contextString += `  **Role**: ${contact.role}\n`;
      if (contact.email) contextString += `  **Email**: ${contact.email}\n`;
      if (contact.notes) contextString += `  **Notes**: ${contact.notes}\n`;
      
      // Inject arbitrary dynamic attributes (e.g., Tags, Industry, Funding Stage)
      if (contact.attributes && Object.keys(contact.attributes).length > 0) {
        for (const [key, value] of Object.entries(contact.attributes)) {
          contextString += `  **${key}**: ${value}\n`;
        }
      }
      contextString += `\n`;
    });

    return contextString;
  }

  /**
   * Main orchestrator function to be called before sending the prompt to the LLM.
   */
  async processQueryForContacts(userMessage) {
    if (!this.isContactQuery(userMessage)) {
      return null;
    }

    const searchTerms = this.extractSearchTerms(userMessage);
    const relevantContacts = await this.retrieveRelevantContacts(searchTerms);
    
    if (relevantContacts.length > 0) {
      return this.buildContactContext(relevantContacts);
    }

    return null;
  }
}

module.exports = new ContactRetrievalService();
