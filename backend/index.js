const express = require('express');
const cors = require("cors");

const app = express();
const PORT = 4000;

let activeClients = 0;
const clients = new Set();

app.use(cors());
app.get('/events', (req, res) => {
		res.setHeader("Content-Type", "text/event-stream");
		res.setHeader("Cache-Control", "no-cache");
		res.setHeader("Connection", "keep-alive");
		res.setHeader("Access-Control-Allow-Origin", "*");
		
		activeClients++;
		clients.add(res)
		broadcast()
		
		const heartbeat = setInterval(() => {
				res.write(": ping\n\n");
		}, 15000);
		
		req.on("close", (err) => {
				clearInterval(heartbeat);
				activeClients--;
				clients.delete(res);
				broadcast()
		})
})

app.get('/', (req, res) => {
		res.send('Server works');
});

function broadcast() {
		for (const client of clients) {
				client.write(`data: ${activeClients}\n\n`);
		}
}

app.listen(PORT, () => {
		console.log(`Server running on http://localhost:${PORT}`);
});
