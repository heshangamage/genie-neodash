const express = require('express');
const cors = require('cors');
const neo4j = require('neo4j-driver');
const path = require('path');
require('dotenv').config({ path: './config.env' });

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Neo4j connection
let driver;
try {
  driver = neo4j.driver(
    process.env.NEO4J_URI || 'bolt://localhost:7687',
    neo4j.auth.basic(
      process.env.NEO4J_USER || 'neo4j',
      process.env.NEO4J_PASSWORD || 'password'
    )
  );
  console.log('Connected to Neo4j database');
} catch (error) {
  console.error('Failed to connect to Neo4j:', error);
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', database: driver ? 'Connected' : 'Disconnected' });
});

// Get database schema
app.get('/api/schema', async (req, res) => {
  if (!driver) {
    return res.status(500).json({ error: 'Database not connected' });
  }

  try {
    const session = driver.session();
    const result = await session.run('CALL db.schema.visualization()');
    await session.close();
    
    res.json({ schema: result.records });
  } catch (error) {
    console.error('Error fetching schema:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get node labels
app.get('/api/labels', async (req, res) => {
  if (!driver) {
    return res.status(500).json({ error: 'Database not connected' });
  }

  try {
    const session = driver.session();
    const result = await session.run('CALL db.labels()');
    await session.close();
    
    const labels = result.records.map(record => record.get('label'));
    res.json({ labels });
  } catch (error) {
    console.error('Error fetching labels:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get relationship types
app.get('/api/relationships', async (req, res) => {
  if (!driver) {
    return res.status(500).json({ error: 'Database not connected' });
  }

  try {
    const session = driver.session();
    const result = await session.run('CALL db.relationshipTypes()');
    await session.close();
    
    const relationships = result.records.map(record => record.get('relationshipType'));
    res.json({ relationships });
  } catch (error) {
    console.error('Error fetching relationships:', error);
    res.status(500).json({ error: error.message });
  }
});

// Execute Cypher query
app.post('/api/query', async (req, res) => {
  if (!driver) {
    return res.status(500).json({ error: 'Database not connected' });
  }

  const { query, parameters = {} } = req.body;
  
  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    const session = driver.session();
    const result = await session.run(query, parameters);
    await session.close();
    
    res.json({
      records: result.records,
      summary: result.summary,
      stats: result.summary.statistics
    });
  } catch (error) {
    console.error('Error executing query:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get sample data
app.get('/api/sample/:label', async (req, res) => {
  if (!driver) {
    return res.status(500).json({ error: 'Database not connected' });
  }

  const { label } = req.params;
  const limit = req.query.limit || 10;

  try {
    const session = driver.session();
    const result = await session.run(
      `MATCH (n:${label}) RETURN n LIMIT $limit`,
      { limit: parseInt(limit) }
    );
    await session.close();
    
    const nodes = result.records.map(record => record.get('n').properties);
    res.json({ nodes });
  } catch (error) {
    console.error('Error fetching sample data:', error);
    res.status(500).json({ error: error.message });
  }
});

// Serve NeoDash application
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`NeoDash server running on http://localhost:${PORT}`);
  console.log(`Database: ${process.env.NEO4J_URI || 'bolt://localhost:7687'}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down gracefully...');
  if (driver) {
    await driver.close();
  }
  process.exit(0);
});


