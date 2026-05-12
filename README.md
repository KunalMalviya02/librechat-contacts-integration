# LibreChat Contacts Workspace Integration

## Overview

This project extends LibreChat by adding a Contacts Workspace feature integrated directly with the AI assistant.

Users can:
- Create and manage contacts
- Import contacts from CSV files
- Store dynamic custom attributes
- Search and browse contacts
- Ask the AI assistant questions about stored contacts during normal chat conversations

The implementation focuses on scalable retrieval-based AI integration instead of sending all contacts directly to the LLM.

---

# Features

## Contacts Management
- Create contacts
- View contact list
- View contact details
- Dynamic arbitrary attributes support
- Search contacts

## CSV Import
- Bulk CSV import support
- Streaming CSV parsing
- Batch database insertion
- Error handling and validation

## AI Chat Integration
The assistant can answer questions like:
- Who works at Stripe?
- What do we know about Sarah Chen?
- Who are the CTOs?
- Which contacts are interested in AI infrastructure?

The system retrieves only relevant contacts before sending context to the LLM.

---

# Tech Stack

## Backend
- Node.js
- Express
- MongoDB
- Mongoose

## Frontend
- React
- Existing LibreChat UI components

## CSV Processing
- csv-parser

## AI Provider
- Google Gemini API via LibreChat

---

# Architecture

## System Flow

```txt
User Query
   ↓
Contact Query Detection
   ↓
Keyword / Entity Extraction
   ↓
MongoDB Retrieval
   ↓
Relevant Contact Selection
   ↓
Prompt Context Builder
   ↓
LLM Response


#Conclusion

This implementation demonstrates how structured application data can be integrated efficiently with an AI assistant inside LibreChat using retrieval-based context injection and scalable backend design.
