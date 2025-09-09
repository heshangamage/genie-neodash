const neo4j = require('neo4j-driver');
require('dotenv').config({ path: './config.env' });

async function setupDemoDatabase() {
    let driver;
    
    try {
        // Create driver
        driver = neo4j.driver(
            process.env.NEO4J_URI || 'bolt://localhost:7687',
            neo4j.auth.basic(
                process.env.NEO4J_USER || 'neo4j',
                process.env.NEO4J_PASSWORD || 'password'
            )
        );

        // Test connection
        await driver.verifyConnectivity();
        console.log('✅ Connected to Neo4j database');

        const session = driver.session();

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await session.run('MATCH (n) DETACH DELETE n');
        console.log('✅ Database cleared');

        // Create sample data
        console.log('📝 Creating sample data...');

        // Create Person nodes
        await session.run(`
            CREATE (keanu:Person {name: 'Keanu Reeves', born: 1964, occupation: 'Actor'})
            CREATE (laurence:Person {name: 'Laurence Fishburne', born: 1961, occupation: 'Actor'})
            CREATE (carrie:Person {name: 'Carrie-Anne Moss', born: 1967, occupation: 'Actor'})
            CREATE (hugo:Person {name: 'Hugo Weaving', born: 1960, occupation: 'Actor'})
            CREATE (lana:Person {name: 'Lana Wachowski', born: 1965, occupation: 'Director'})
            CREATE (lilly:Person {name: 'Lilly Wachowski', born: 1967, occupation: 'Director'})
        `);

        // Create Movie nodes
        await session.run(`
            CREATE (matrix:Movie {title: 'The Matrix', year: 1999, genre: 'Sci-Fi'})
            CREATE (matrix2:Movie {title: 'The Matrix Reloaded', year: 2003, genre: 'Sci-Fi'})
            CREATE (matrix3:Movie {title: 'The Matrix Revolutions', year: 2003, genre: 'Sci-Fi'})
        `);

        // Create Genre nodes
        await session.run(`
            CREATE (scifi:Genre {name: 'Science Fiction', description: 'Futuristic and technological themes'})
            CREATE (action:Genre {name: 'Action', description: 'High-energy and fast-paced sequences'})
            CREATE (thriller:Genre {name: 'Thriller', description: 'Suspenseful and exciting plots'})
        `);

        // Create relationships
        await session.run(`
            MATCH (keanu:Person {name: 'Keanu Reeves'})
            MATCH (matrix:Movie {title: 'The Matrix'})
            MATCH (matrix2:Movie {title: 'The Matrix Reloaded'})
            MATCH (matrix3:Movie {title: 'The Matrix Revolutions'})
            CREATE (keanu)-[:ACTED_IN {role: 'Neo'}]->(matrix)
            CREATE (keanu)-[:ACTED_IN {role: 'Neo'}]->(matrix2)
            CREATE (keanu)-[:ACTED_IN {role: 'Neo'}]->(matrix3)
        `);

        await session.run(`
            MATCH (laurence:Person {name: 'Laurence Fishburne'})
            MATCH (matrix:Movie {title: 'The Matrix'})
            MATCH (matrix2:Movie {title: 'The Matrix Reloaded'})
            MATCH (matrix3:Movie {title: 'The Matrix Revolutions'})
            CREATE (laurence)-[:ACTED_IN {role: 'Morpheus'}]->(matrix)
            CREATE (laurence)-[:ACTED_IN {role: 'Morpheus'}]->(matrix2)
            CREATE (laurence)-[:ACTED_IN {role: 'Morpheus'}]->(matrix3)
        `);

        await session.run(`
            MATCH (carrie:Person {name: 'Carrie-Anne Moss'})
            MATCH (matrix:Movie {title: 'The Matrix'})
            MATCH (matrix2:Movie {title: 'The Matrix Reloaded'})
            MATCH (matrix3:Movie {title: 'The Matrix Revolutions'})
            CREATE (carrie)-[:ACTED_IN {role: 'Trinity'}]->(matrix)
            CREATE (carrie)-[:ACTED_IN {role: 'Trinity'}]->(matrix2)
            CREATE (carrie)-[:ACTED_IN {role: 'Trinity'}]->(matrix3)
        `);

        await session.run(`
            MATCH (hugo:Person {name: 'Hugo Weaving'})
            MATCH (matrix:Movie {title: 'The Matrix'})
            MATCH (matrix2:Movie {title: 'The Matrix Reloaded'})
            MATCH (matrix3:Movie {title: 'The Matrix Revolutions'})
            CREATE (hugo)-[:ACTED_IN {role: 'Agent Smith'}]->(matrix)
            CREATE (hugo)-[:ACTED_IN {role: 'Agent Smith'}]->(matrix2)
            CREATE (hugo)-[:ACTED_IN {role: 'Agent Smith'}]->(matrix3)
        `);

        await session.run(`
            MATCH (lana:Person {name: 'Lana Wachowski'})
            MATCH (lilly:Person {name: 'Lilly Wachowski'})
            MATCH (matrix:Movie {title: 'The Matrix'})
            MATCH (matrix2:Movie {title: 'The Matrix Reloaded'})
            MATCH (matrix3:Movie {title: 'The Matrix Revolutions'})
            CREATE (lana)-[:DIRECTED]->(matrix)
            CREATE (lilly)-[:DIRECTED]->(matrix)
            CREATE (lana)-[:DIRECTED]->(matrix2)
            CREATE (lilly)-[:DIRECTED]->(matrix2)
            CREATE (lana)-[:DIRECTED]->(matrix3)
            CREATE (lilly)-[:DIRECTED]->(matrix3)
        `);

        // Connect movies to genres
        await session.run(`
            MATCH (matrix:Movie {title: 'The Matrix'})
            MATCH (matrix2:Movie {title: 'The Matrix Reloaded'})
            MATCH (matrix3:Movie {title: 'The Matrix Revolutions'})
            MATCH (scifi:Genre {name: 'Science Fiction'})
            MATCH (action:Genre {name: 'Action'})
            MATCH (thriller:Genre {name: 'Thriller'})
            CREATE (matrix)-[:HAS_GENRE]->(scifi)
            CREATE (matrix)-[:HAS_GENRE]->(action)
            CREATE (matrix)-[:HAS_GENRE]->(thriller)
            CREATE (matrix2)-[:HAS_GENRE]->(scifi)
            CREATE (matrix2)-[:HAS_GENRE]->(action)
            CREATE (matrix3)-[:HAS_GENRE]->(scifi)
            CREATE (matrix3)-[:HAS_GENRE]->(action)
        `);

        // Create some additional relationships
        await session.run(`
            MATCH (keanu:Person {name: 'Keanu Reeves'})
            MATCH (laurence:Person {name: 'Laurence Fishburne'})
            MATCH (carrie:Person {name: 'Carrie-Anne Moss'})
            CREATE (keanu)-[:CO_STARRED_WITH]->(laurence)
            CREATE (keanu)-[:CO_STARRED_WITH]->(carrie)
            CREATE (laurence)-[:CO_STARRED_WITH]->(carrie)
        `);

        await session.close();
        console.log('✅ Sample data created successfully!');

        // Display statistics
        const statsSession = driver.session();
        const nodeCount = await statsSession.run('MATCH (n) RETURN count(n) as count');
        const relCount = await statsSession.run('MATCH ()-[r]->() RETURN count(r) as count');
        
        console.log(`📊 Database Statistics:`);
        console.log(`   Nodes: ${nodeCount.records[0].get('count').toNumber()}`);
        console.log(`   Relationships: ${relCount.records[0].get('count').toNumber()}`);
        
        await statsSession.close();

    } catch (error) {
        console.error('❌ Error setting up demo database:', error.message);
        
        if (error.message.includes('ECONNREFUSED')) {
            console.log('\n💡 Make sure Neo4j is running and accessible.');
            console.log('   You can start Neo4j Desktop or Neo4j Community Edition.');
            console.log('   Default connection: bolt://localhost:7687');
        }
        
        if (error.message.includes('authentication failure')) {
            console.log('\n💡 Check your username and password in config.env');
            console.log('   Default Neo4j credentials: neo4j/password');
        }
        
    } finally {
        if (driver) {
            await driver.close();
        }
    }
}

// Run the setup
setupDemoDatabase();


