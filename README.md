# Genie NeoDash - Graph Database Visualization

A modern, responsive NeoDash application for visualizing and exploring your `genie.db` Neo4j database. This application provides an intuitive interface for running Cypher queries, exploring graph data, and visualizing relationships between nodes.

## Features

- 🎯 **Interactive Graph Visualization**: Powered by vis.js for smooth, interactive graph rendering
- 🔍 **Cypher Query Interface**: Execute custom Cypher queries with syntax highlighting
- 📊 **Database Schema Explorer**: View labels, relationships, and database structure
- 🎨 **Modern UI/UX**: Beautiful, responsive design with smooth animations
- 📱 **Mobile Responsive**: Works seamlessly on desktop and mobile devices
- 🚀 **Real-time Updates**: Live connection status and query execution feedback
- 💾 **Data Export**: Export graph data and query results
- 🎮 **Graph Controls**: Zoom, pan, physics toggle, and view management

## Prerequisites

Before running this application, ensure you have:

1. **Node.js** (v14 or higher) installed on your system
2. **Neo4j Database** running and accessible
3. Your `genie.db` database file in the project directory

## Installation

1. **Clone or download** the project files to your local machine

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure database connection**:
   - Edit `config.env` file with your Neo4j connection details
   - Update the following variables:
     ```
     NEO4J_URI=bolt://localhost:7687
     NEO4J_USER=neo4j
     NEO4J_PASSWORD=your_password
     NEO4J_DATABASE=neo4j
     ```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Usage

### 1. Database Connection
- The application automatically checks connection status
- Green indicator = Connected, Red = Disconnected
- Ensure your Neo4j database is running and accessible

### 2. Exploring Database Schema
- **Labels**: Click on node labels to load sample data
- **Relationships**: Click on relationship types to explore connections
- **Schema**: Use the "Database Schema" quick query to visualize structure

### 3. Running Cypher Queries
- Type your Cypher query in the text area
- Click "Execute" or press `Ctrl+Enter`
- View results in both graph and tabular format

### 4. Quick Queries
Use predefined queries for common operations:
- **All Nodes (10)**: Load first 10 nodes from database
- **All Relationships (20)**: Show connections between nodes
- **Database Schema**: Visualize database structure

### 5. Graph Navigation
- **Zoom**: Use zoom controls or mouse wheel
- **Pan**: Click and drag to move around
- **Physics**: Toggle physics simulation on/off
- **Fit View**: Automatically fit graph to viewport

### 6. Data Export
- Export current graph view as JSON
- Includes nodes, edges, and query information
- Useful for analysis or sharing

## API Endpoints

The application provides several REST API endpoints:

- `GET /api/health` - Database connection status
- `GET /api/schema` - Database schema information
- `GET /api/labels` - Available node labels
- `GET /api/relationships` - Available relationship types
- `POST /api/query` - Execute Cypher queries
- `GET /api/sample/:label` - Sample data for specific labels

## Configuration

### Environment Variables
Create a `config.env` file with your settings:

```env
# Neo4j Database Configuration
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=your_password
NEO4J_DATABASE=neo4j

# Server Configuration
PORT=3000
NODE_ENV=development
```

### Customizing Colors
Edit the `getNodeColor()` and `getEdgeColor()` methods in `public/app.js` to customize node and edge colors based on labels and relationship types.

## Troubleshooting

### Connection Issues
1. **Check Neo4j Status**: Ensure Neo4j service is running
2. **Verify Credentials**: Check username/password in `config.env`
3. **Network Access**: Confirm Neo4j is accessible from your application
4. **Port Configuration**: Default Neo4j bolt port is 7687

### Performance Issues
1. **Limit Query Results**: Use `LIMIT` clauses in Cypher queries
2. **Disable Physics**: Toggle physics off for large graphs
3. **Optimize Queries**: Use proper indexes and query patterns

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Responsive design for mobile devices

## Development

### Project Structure
```
genie-neodash/
├── public/              # Frontend files
│   ├── index.html      # Main HTML file
│   ├── styles.css      # CSS styles
│   └── app.js          # JavaScript application
├── index.js            # Express server
├── package.json        # Dependencies
├── config.env          # Configuration
└── README.md           # This file
```

### Adding Features
1. **New API Endpoints**: Add routes in `index.js`
2. **UI Components**: Extend HTML and CSS in `public/` directory
3. **Graph Features**: Enhance `app.js` with new visualization options

### Building for Production
```bash
npm run build
npm run serve
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review Neo4j documentation
3. Open an issue in the repository

## Acknowledgments

- **Neo4j**: Graph database platform
- **vis.js**: Network visualization library
- **Express.js**: Web application framework
- **Font Awesome**: Icon library

---

**Happy Graph Exploring! 🚀**


