console.log('server.js started');

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const PORT = 5000;
const MONGO_URI = "mongodb+srv://gladies:mary@cluster0.rismpsx.mongodb.net/NotesDB?retryWrites=true&w=majority&appName=Cluster0";
/*dotenv.config({ path: path.resolve(__dirname, '.env') });*/

console.log('ENV PORT:', PORT); 
console.log('ENV MONGO_URI:', MONGO_URI);

async function startServer() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected.');

    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use('/api/auth', require('./routes/auth'));
    app.use('/api/notes', require('./routes/notes'));

    // Serve React static files from frontend/build
    app.use(express.static(path.join(__dirname, '../frontend/build')));

    // For all other routes, serve React's index.html file (client-side routing)
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
    });

    const PORTT = PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORTT}`);
    });

  } catch (error) {
    console.error('Error in startServer:', error);
  }
}

startServer();
