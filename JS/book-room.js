const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB connection URI
const uri = 'mongodb://localhost:27017/Hotel'; // Your MongoDB connection string
const dbName = 'Hotel'; // Your database name
let db;

// Connect to MongoDB
MongoClient.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(client => {
        console.log('Connected to Database');
        db = client.db(dbName);
    })
    .catch(error => console.error(error));

// Route to serve the booking page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'booking.html')); // Ensure booking.html is in the same directory
});

// Route for booking a room
app.post('/book-room', async (req, res) => {
    const { roomId, name, email, arrival, departure, roomType, phone } = req.body;

    try {
        // Check if the room is available
        const room = await db.collection('rooms').findOne({ room_id: parseInt(roomId), room_type: roomType });
        
        if (room && room.is_available === true) {
            // Insert booking
            const bookingData = {
                room_id: roomId,
                customerName: name,
                email: email,
                arrivalDate: new Date(arrival),
                departure: new Date(departure),
                roomType: roomType,
                phone: phone,
            };

            await db.collection('bookings').insertOne(bookingData);

            // Update room availability
            await db.collection('rooms').updateOne(
                { room_id: parseInt(roomId) },
                { $set: { is_available: false } }
            );

            res.send(`<script>alert("Room booked successfully!"); window.location.replace("afterlogin.html");</script>`);
        } else {
            res.send(`<script>alert("Sorry, the selected room is not available."); window.location.replace("afterlogin.html");</script>`);
        }
    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
});

// Route for after login (just a placeholder)
app.get('/afterlogin', (req, res) => {
    res.send('After Login Page');
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

